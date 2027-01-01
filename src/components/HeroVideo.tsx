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

declare global {
  interface Window {
    __hitechSegs?: Record<
      string,
      {
        startMs: number;
        promise: Promise<{ buf: ArrayBuffer; res: Response } | null>;
      }
    >;
  }
}

interface HeroVideoProps {
  bundle: HlsBundle;
  isSafariNative: boolean;
}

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
        for (const q of ["480p", "720p", "1080p"] as HlsQuality[]) {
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
              // Clear once consumed by an active, non-aborted loader
              if (segMap && segMap[matchedKey] === prefetched) {
                delete segMap[matchedKey];
              }
              const tEnd = performance.now();
              activeStats.aborted = false;
              activeStats.loading = {
                start: tStart,
                first: tEnd,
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

export function HeroVideo({ bundle, isSafariNative }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const autoplayBlockedRef = useRef(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    let hls: Hls | null = null;
    let mediaRecoveryAttempts = 0;
    let networkRecoveryAttempts = 0;
    let switchedToMp4 = false;

    const navConn = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection;
    const isPhone = window.matchMedia("(max-width: 767px)").matches;
    const isSlowNetwork =
      Boolean(navConn?.saveData) ||
      navConn?.effectiveType === "slow-2g" ||
      navConn?.effectiveType === "2g" ||
      navConn?.effectiveType === "3g";

    const mp4Fallback = isPhone || isSlowNetwork
      ? bundle.mobileMp4Url
      : bundle.desktopMp4Url;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const attemptPlay = () => {
      if (cancelled || autoplayBlockedRef.current || !video.paused) return;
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

    const startMp4Fallback = () => {
      if (cancelled || switchedToMp4) return;
      switchedToMp4 = true;
      if (hls) {
        hls.destroy();
        hls = null;
      }
      video.src = mp4Fallback;
      video.load();
      attemptPlay();
    };

    // 1. Native HLS already set in SSR on Safari macOS & iOS
    if (isSafariNative && video.canPlayType("application/vnd.apple.mpegurl")) {
      attemptPlay();
      return () => {
        cancelled = true;
      };
    }

    // 2. Adaptive HLS via Hls.js (Chrome, Edge, Firefox, Android)
    if (Hls.isSupported()) {
      const startLevel = isPhone || isSlowNetwork ? 0 : 1;
      const initialEstimate =
        isPhone || isSlowNetwork ? 950_000 : 3_200_000;

      const instance = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        startLevel,
        // Cap mobile phones at 720p (level 1) to save RAM/battery while keeping 720p sharp;
        // allow desktop/tablet (>= 768px) to ramp all the way up to 1080p (level 2).
        capLevelToPlayerSize: false,
        autoStartLoad: true,
        startFragPrefetch: true,
        pLoader: createInstantPlaylistLoader(bundle),
        fLoader: createPrefetchAwareFragLoader(),
        abrEwmaDefaultEstimate: initialEstimate,
        abrBandWidthFactor: 0.85,
        abrBandWidthUpFactor: 0.72,
        // Retain full 61.5s back-buffer so continuous looping never re-fetches segments
        backBufferLength: 70,
        maxBufferLength: 24,
        maxMaxBufferLength: 65,
        maxBufferSize: 45 * 1000 * 1000,
        manifestLoadingMaxRetry: 3,
        levelLoadingMaxRetry: 3,
        fragLoadingMaxRetry: 4,
      });

      if (isPhone) {
        instance.autoLevelCapping = 1;
        instance.on(Hls.Events.MANIFEST_PARSED, () => {
          instance.autoLevelCapping = 1;
        });
      }

      hls = instance;

      instance.on(Hls.Events.MANIFEST_PARSED, () => {
        attemptPlay();
      });

      instance.on(Hls.Events.ERROR, (_event, data) => {
        if (cancelled) return;

        // If a segment returns HTTP 404/403/500, switch immediately to MP4 fallback
        // instead of stalling on repeated retries.
        const httpCode = data.response?.code;
        if (
          data.type === Hls.ErrorTypes.NETWORK_ERROR &&
          typeof httpCode === "number" &&
          httpCode >= 400
        ) {
          startMp4Fallback();
          return;
        }

        if (!data.fatal) return;

        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
          if (networkRecoveryAttempts < 2) {
            networkRecoveryAttempts += 1;
            instance.startLoad();
          } else {
            startMp4Fallback();
          }
        } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          if (mediaRecoveryAttempts < 2) {
            mediaRecoveryAttempts += 1;
            instance.recoverMediaError();
          } else {
            startMp4Fallback();
          }
        } else {
          startMp4Fallback();
        }
      });

      instance.attachMedia(video);
      instance.loadSource(bundle.masterUrl);

      return () => {
        cancelled = true;
        instance.destroy();
        hls = null;
      };
    }

    // 3. Fallback for browsers supporting native HLS without MediaSource
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = bundle.masterUrl;
      video.load();
      attemptPlay();
      return () => {
        cancelled = true;
      };
    }

    // 4. Optimized MP4 fallback
    startMp4Fallback();
    return () => {
      cancelled = true;
    };
  }, [bundle, isSafariNative]);

  return (
    <section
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
            if (v && v.paused && !autoplayBlockedRef.current) {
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
