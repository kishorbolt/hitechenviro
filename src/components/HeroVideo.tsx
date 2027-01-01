"use client";

import Hls, {
  type FragmentLoaderConstructor,
  type FragmentLoaderContext,
  type LoaderCallbacks,
  type LoaderConfiguration,
  type PlaylistLoaderConstructor,
  type PlaylistLoaderContext,
} from "hls.js";
import { useEffect, useRef, useState } from "react";
import type { HlsBundle, HlsQuality } from "@/lib/hlsManifest";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface PrefetchedSegment {
  startMs: number;
  promise: Promise<{
    buf: ArrayBuffer;
    res: Response;
    firstMs?: number;
    endMs?: number;
  } | null>;
}

declare global {
  interface Window {
    __hitechSegs?: Record<string, PrefetchedSegment>;
  }
}

interface HeroVideoProps {
  bundle: HlsBundle;
  isSafariNative: boolean;
}

const HLS_QUALITIES: HlsQuality[] = ["360p", "480p", "720p", "1080p"];

function createInstantPlaylistLoader(
  bundle: HlsBundle
): PlaylistLoaderConstructor {
  const BaseLoader = Hls.DefaultConfig
    .loader as unknown as PlaylistLoaderConstructor;

  return class InstantPlaylistLoader extends BaseLoader {
    private aborted = false;
    private destroyed = false;

    override abort() {
      this.aborted = true;
      if (!this.destroyed) {
        super.abort();
      }
    }

    override destroy() {
      this.aborted = true;
      this.destroyed = true;
      super.destroy();
    }

    override load(
      context: PlaylistLoaderContext,
      config: LoaderConfiguration,
      callbacks: LoaderCallbacks<PlaylistLoaderContext>
    ) {
      this.aborted = false;
      const url = context.url;
      let inlineBody: string | null = null;

      if (url.includes("/api/media/hls/master.m3u8")) {
        inlineBody = bundle.masterPlaylist;
      } else {
        for (const q of HLS_QUALITIES) {
          if (url.includes(`/api/media/hls/${q}/index.m3u8`)) {
            inlineBody = bundle.variantPlaylists[q];
            break;
          }
        }
      }

      if (inlineBody !== null) {
        const stats = this.stats;
        if (this.destroyed || !stats) {
          return;
        }
        const body = inlineBody;
        this.context = context;
        const now = performance.now();
        stats.aborted = false;
        stats.loading = { start: now, first: now, end: now };
        stats.loaded = body.length;
        stats.total = body.length;
        queueMicrotask(() => {
          const activeStats = this.stats;
          if (
            this.aborted ||
            this.destroyed ||
            !activeStats ||
            activeStats.aborted
          ) {
            return;
          }
          callbacks.onSuccess(
            { url, data: body },
            activeStats,
            context,
            new Response(body, {
              status: 200,
              headers: {
                "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8",
              },
            })
          );
        });
        return;
      }

      if (!this.destroyed && this.stats) {
        super.load(context, config, callbacks);
      }
    }
  };
}

function createPrefetchAwareFragLoader(): FragmentLoaderConstructor {
  const BaseLoader = Hls.DefaultConfig
    .loader as unknown as FragmentLoaderConstructor;

  return class PrefetchAwareFragLoader extends BaseLoader {
    private aborted = false;
    private destroyed = false;

    override abort() {
      this.aborted = true;
      if (!this.destroyed) {
        super.abort();
      }
    }

    override destroy() {
      this.aborted = true;
      this.destroyed = true;
      super.destroy();
    }

    override load(
      context: FragmentLoaderContext,
      config: LoaderConfiguration,
      callbacks: LoaderCallbacks<FragmentLoaderContext>
    ) {
      this.aborted = false;
      const segMap =
        typeof window !== "undefined" ? window.__hitechSegs : undefined;
      const matchedKey = segMap
        ? Object.keys(segMap).find((k) => context.url.endsWith(k))
        : undefined;
      const prefetched = matchedKey && segMap ? segMap[matchedKey] : undefined;

      if (prefetched && matchedKey) {
        const stats = this.stats;
        if (this.destroyed || !stats) {
          return;
        }
        this.context = context;
        const tStart = prefetched.startMs || performance.now();
        prefetched.promise
          .then((result) => {
            const activeStats = this.stats;
            if (
              this.aborted ||
              this.destroyed ||
              !activeStats ||
              activeStats.aborted
            ) {
              return;
            }
            if (result && result.buf.byteLength > 0) {
              if (segMap && segMap[matchedKey] === prefetched) {
                delete segMap[matchedKey];
              }
              const fallbackNow = performance.now();
              const tFirst = result.firstMs || fallbackNow;
              const tEnd = result.endMs || fallbackNow;
              activeStats.aborted = false;
              activeStats.loading = {
                start: tStart,
                first: tFirst,
                end: tEnd,
              };
              activeStats.loaded = result.buf.byteLength;
              activeStats.total = result.buf.byteLength;
              callbacks.onSuccess(
                { url: context.url, data: result.buf },
                activeStats,
                context,
                result.res
              );
            } else {
              super.load(context, config, callbacks);
            }
          })
          .catch(() => {
            if (!this.aborted && !this.destroyed && this.stats) {
              super.load(context, config, callbacks);
            }
          });
        return;
      }

      if (!this.destroyed && this.stats) {
        super.load(context, config, callbacks);
      }
    }
  };
}

type DeviceTier = "low" | "mid" | "high";

export function HeroVideo({ bundle, isSafariNative }: HeroVideoProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const autoplayBlockedRef = useRef(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    let cancelled = false;
    let hls: Hls | null = null;
    let mediaRecoveryAttempts = 0;
    let networkRecoveryAttempts = 0;
    let switchedToMp4 = false;
    let inViewport = true;
    let waitingSince: number | null = null;
    let stallRecoveryCycles = 0;

    const nav = navigator as Navigator & {
      connection?: NetworkInformationLike;
      deviceMemory?: number;
    };
    const navConn = nav.connection;
    const deviceMemory = nav.deviceMemory;
    const hwConcurrency = navigator.hardwareConcurrency || 4;
    const isPhone = window.matchMedia("(max-width: 767px)").matches;

    const isVerySlowNetwork =
      Boolean(navConn?.saveData) ||
      navConn?.effectiveType === "slow-2g" ||
      navConn?.effectiveType === "2g";
    const isSlowNetwork =
      isVerySlowNetwork || navConn?.effectiveType === "3g";
    const isLowRamDevice =
      (typeof deviceMemory === "number" && deviceMemory <= 2) ||
      (isPhone && hwConcurrency <= 4);

    let tier: DeviceTier = "high";
    if (isSlowNetwork || isLowRamDevice) {
      tier = "low";
    } else if (
      isPhone ||
      (typeof deviceMemory === "number" && deviceMemory <= 4)
    ) {
      tier = "mid";
    }

    const mp4Fallback = isVerySlowNetwork
      ? bundle.lowMp4Url
      : tier === "low"
      ? bundle.sdMp4Url
      : tier === "mid"
      ? bundle.mobileMp4Url
      : bundle.desktopMp4Url;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const canResume = () =>
      !cancelled && !document.hidden && inViewport && !autoplayBlockedRef.current;

    const attemptPlay = () => {
      if (!canResume() || !video.paused) return;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err: unknown) => {
          const name = err instanceof Error ? err.name : "";
          if (name === "NotAllowedError") {
            autoplayBlockedRef.current = true;
          }
        });
      }
    };

    const startMp4Fallback = (resumeAtSeconds = 0) => {
      if (cancelled || switchedToMp4) return;
      switchedToMp4 = true;
      waitingSince = null;
      if (hls) {
        hls.destroy();
        hls = null;
      }
      video.src = mp4Fallback;
      if (resumeAtSeconds > 1 && Number.isFinite(resumeAtSeconds)) {
        const restorePosition = () => {
          if (!cancelled && Number.isFinite(video.duration)) {
            video.currentTime = Math.min(
              resumeAtSeconds,
              Math.max(0, video.duration - 1)
            );
          }
          attemptPlay();
        };
        video.addEventListener("loadedmetadata", restorePosition, {
          once: true,
        });
      }
      video.load();
      attemptPlay();
    };

    const stepDownQuality = (instance: Hls) => {
      const activeLevel =
        instance.currentLevel >= 0
          ? instance.currentLevel
          : instance.nextLoadLevel;
      if (activeLevel > 0) {
        const lower = activeLevel - 1;
        instance.nextLoadLevel = lower;
        if (instance.autoLevelCapping < 0 || instance.autoLevelCapping > lower) {
          instance.autoLevelCapping = lower;
        }
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (!video.paused) video.pause();
      } else if (inViewport) {
        attemptPlay();
        if (hls) hls.startLoad();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some(
            (e) => e.isIntersecting || e.intersectionRatio > 0.05
          );
          inViewport = visible;
          if (!visible) {
            if (!video.paused) video.pause();
          } else if (!document.hidden) {
            attemptPlay();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(container);
    }

    const onOnline = () => {
      waitingSince = null;
      if (hls && !cancelled) {
        hls.startLoad(video.currentTime || 0);
      }
      attemptPlay();
    };
    window.addEventListener("online", onOnline);

    const onWaiting = () => {
      if (waitingSince === null) waitingSince = performance.now();
    };
    const onPlaying = () => {
      waitingSince = null;
      stallRecoveryCycles = 0;
    };
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("playing", onPlaying);

    const watchdogId = window.setInterval(() => {
      if (
        cancelled ||
        switchedToMp4 ||
        document.hidden ||
        !inViewport ||
        autoplayBlockedRef.current
      ) {
        return;
      }
      if (
        waitingSince !== null &&
        video.readyState < 3 &&
        navigator.onLine &&
        performance.now() - waitingSince > 3000
      ) {
        stallRecoveryCycles += 1;
        waitingSince = performance.now();
        if (hls && stallRecoveryCycles < 3) {
          stepDownQuality(hls);
          hls.startLoad(video.currentTime || 0);
          attemptPlay();
        } else {
          startMp4Fallback(video.currentTime || 0);
        }
      }
    }, 1500);

    const cleanupCommon = () => {
      cancelled = true;
      window.clearInterval(watchdogId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("online", onOnline);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("playing", onPlaying);
      if (observer) observer.disconnect();
      if (window.__hitechSegs) {
        delete window.__hitechSegs;
      }
      if (hls) {
        hls.destroy();
        hls = null;
      }
      video.pause();
      video.removeAttribute("src");
      video.load();
    };

    // 1. Native HLS already set in SSR on Safari macOS & iOS
    if (isSafariNative && video.canPlayType("application/vnd.apple.mpegurl")) {
      if (!video.getAttribute("src")) {
        video.src = bundle.masterUrl;
      }
      attemptPlay();
      return cleanupCommon;
    }

    // 2. Adaptive HLS via Hls.js (Chrome, Edge, Firefox, Android)
    if (Hls.isSupported()) {
      const startLevel = tier === "low" ? 0 : 1;
      const levelCap = isVerySlowNetwork
        ? 0
        : tier === "low"
        ? 1
        : tier === "mid"
        ? 2
        : -1;
      const initialEstimate =
        tier === "low" ? 450_000 : tier === "mid" ? 950_000 : 2_400_000;

      const bufferSettings =
        tier === "low"
          ? {
              maxBufferLength: 10,
              maxMaxBufferLength: 18,
              backBufferLength: 6,
              maxBufferSize: 10 * 1000 * 1000,
            }
          : tier === "mid"
          ? {
              maxBufferLength: 16,
              maxMaxBufferLength: 28,
              backBufferLength: 12,
              maxBufferSize: 20 * 1000 * 1000,
            }
          : {
              maxBufferLength: 24,
              maxMaxBufferLength: 65,
              backBufferLength: 70,
              maxBufferSize: 45 * 1000 * 1000,
            };

      const instance = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        startLevel,
        capLevelToPlayerSize: tier === "high" ? false : true,
        autoStartLoad: true,
        startFragPrefetch: true,
        pLoader: createInstantPlaylistLoader(bundle),
        fLoader: createPrefetchAwareFragLoader(),
        abrEwmaDefaultEstimate: initialEstimate,
        abrEwmaFastVoD: 3.0,
        abrEwmaSlowVoD: 9.0,
        abrBandWidthFactor: 0.72,
        abrBandWidthUpFactor: 0.55,
        manifestLoadingMaxRetry: 3,
        levelLoadingMaxRetry: 3,
        fragLoadingMaxRetry: 4,
        ...bufferSettings,
      });

      if (levelCap >= 0) {
        instance.autoLevelCapping = levelCap;
      }

      hls = instance;

      instance.on(Hls.Events.MANIFEST_PARSED, () => {
        if (levelCap >= 0) {
          instance.autoLevelCapping = levelCap;
        }
        attemptPlay();
      });

      instance.on(Hls.Events.ERROR, (_event, data) => {
        if (cancelled) return;

        const httpCode = data.response?.code;
        if (
          data.type === Hls.ErrorTypes.NETWORK_ERROR &&
          typeof httpCode === "number" &&
          httpCode >= 400
        ) {
          startMp4Fallback(video.currentTime || 0);
          return;
        }

        // Proactively step down quality on non-fatal stalls or slow fragment timeouts
        if (!data.fatal) {
          if (
            data.details === Hls.ErrorDetails.BUFFER_STALLED_ERROR ||
            data.details === Hls.ErrorDetails.FRAG_LOAD_TIMEOUT ||
            data.details === Hls.ErrorDetails.FRAG_LOAD_ERROR
          ) {
            stepDownQuality(instance);
          }
          return;
        }

        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
          if (networkRecoveryAttempts < 2) {
            networkRecoveryAttempts += 1;
            stepDownQuality(instance);
            instance.startLoad(video.currentTime || 0);
          } else {
            startMp4Fallback(video.currentTime || 0);
          }
        } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          if (mediaRecoveryAttempts < 2) {
            mediaRecoveryAttempts += 1;
            instance.recoverMediaError();
          } else {
            startMp4Fallback(video.currentTime || 0);
          }
        } else {
          startMp4Fallback(video.currentTime || 0);
        }
      });

      instance.attachMedia(video);
      instance.loadSource(bundle.masterUrl);

      return cleanupCommon;
    }

    // 3. Fallback for browsers supporting native HLS without MediaSource
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = bundle.masterUrl;
      video.load();
      attemptPlay();
      return cleanupCommon;
    }

    // 4. Optimized +faststart MP4 fallback
    startMp4Fallback();
    return cleanupCommon;
  }, [bundle, isSafariNative]);

  return (
    <section
      ref={containerRef}
      aria-label="Hitech Enviro Solutions Aerial Facility Video"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className="relative h-[54vh] min-h-[300px] max-h-[520px] w-full select-none overflow-hidden bg-[#071426] sm:h-[72vh] sm:max-h-[760px] lg:h-[calc(100vh-92px)] lg:min-h-[540px] lg:max-h-[880px]"
    >
      {!playbackFailed && (
        <video
          ref={videoRef}
          src={isSafariNative ? bundle.masterUrl : undefined}
          preload="auto"
          controls={false}
          controlsList="nodownload noplaybackrate noremoteplayback"
          disablePictureInPicture
          disableRemotePlayback
          muted
          autoPlay
          loop
          playsInline
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          onCanPlay={() => {
            const v = videoRef.current;
            if (v && v.paused && !document.hidden && !autoplayBlockedRef.current) {
              v.play().catch((err: unknown) => {
                const name = err instanceof Error ? err.name : "";
                if (name === "NotAllowedError") {
                  autoplayBlockedRef.current = true;
                }
              });
            }
          }}
          onEnded={() => {
            const v = videoRef.current;
            if (v && !autoplayBlockedRef.current) {
              v.currentTime = 0;
              v.play().catch(() => {});
            }
          }}
          onError={() => {
            setPlaybackFailed(true);
          }}
          className="pointer-events-none h-full w-full object-cover object-[52%_48%]"
        />
      )}

      {/* Transparent Interaction Guard against video right-click & drag-save */}
      <div
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className="absolute inset-0 z-10 bg-transparent"
      />
    </section>
  );
}
