"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface HeroVideoProps {
  hlsUrl: string;
  desktopMp4Url: string;
  mobileMp4Url: string;
}

export function HeroVideo({
  hlsUrl,
  desktopMp4Url,
  mobileMp4Url,
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const navConn = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection;
    const saveData = Boolean(navConn?.saveData);
    const verySlowNetwork =
      navConn?.effectiveType === "slow-2g" || navConn?.effectiveType === "2g";

    // On reduced motion, Data Saver, or ultra-slow 2G networks, stay on crisp poster
    if (prefersReducedMotion || saveData || verySlowNetwork) {
      return;
    }

    let cancelled = false;
    let hlsInstance: { destroy: () => void } | null = null;
    let mediaRecoveryAttempts = 0;
    let networkRecoveryAttempts = 0;
    let switchedToMp4Fallback = false;

    const isPhone = window.matchMedia("(max-width: 767px)").matches;
    const isTabletOrSmaller = window.matchMedia("(max-width: 1023px)").matches;
    const isConstrained3g = navConn?.effectiveType === "3g";
    const mp4Fallback = isPhone || isConstrained3g ? mobileMp4Url : desktopMp4Url;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const attemptPlay = () => {
      if (cancelled) return;
      const p = video.play();
      if (p !== undefined) {
        p.catch(() => {
          // Autoplay blocked by browser policy; crisp aerial poster remains visible
        });
      }
    };

    const startMp4Fallback = () => {
      if (cancelled || switchedToMp4Fallback) return;
      switchedToMp4Fallback = true;
      if (hlsInstance) {
        hlsInstance.destroy();
        hlsInstance = null;
      }
      video.src = mp4Fallback;
      video.load();
      attemptPlay();
    };

    const initPlayback = async () => {
      // 1. Prefer Hls.js (Chrome, Edge, Firefox, Android) for adaptive multi-bitrate streaming
      try {
        const { default: Hls } = await import("hls.js");
        if (cancelled) return;

        if (Hls.isSupported()) {
          const initialEstimate =
            isPhone || isConstrained3g
              ? 1_500_000
              : isTabletOrSmaller
              ? 2_400_000
              : 4_500_000;

          const hls = new Hls({
            enableWorker: true,
            lowLatencyMode: false,
            startLevel: -1,
            capLevelToPlayerSize: true,
            abrEwmaDefaultEstimate: initialEstimate,
            maxBufferLength: 20,
            maxMaxBufferLength: 40,
            maxBufferSize: 32 * 1000 * 1000,
            backBufferLength: 10,
            manifestLoadingMaxRetry: 3,
            levelLoadingMaxRetry: 3,
            fragLoadingMaxRetry: 4,
            xhrSetup: (xhr) => {
              xhr.withCredentials = false;
            },
          });

          hlsInstance = hls;

          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            attemptPlay();
          });

          hls.on(Hls.Events.ERROR, (_event, data) => {
            if (!data.fatal || cancelled) return;

            if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
              if (networkRecoveryAttempts < 2) {
                networkRecoveryAttempts += 1;
                hls.startLoad();
              } else {
                startMp4Fallback();
              }
            } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
              if (mediaRecoveryAttempts < 2) {
                mediaRecoveryAttempts += 1;
                hls.recoverMediaError();
              } else {
                startMp4Fallback();
              }
            } else {
              startMp4Fallback();
            }
          });

          hls.loadSource(hlsUrl);
          hls.attachMedia(video);
          return;
        }
      } catch {
        // Fall through to native HLS / MP4 fallback
      }

      if (cancelled) return;

      // 2. Native HLS (Safari macOS, iPhone, iPad)
      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = hlsUrl;
        video.load();
        attemptPlay();
        return;
      }

      // 3. Optimized MP4 fallback
      startMp4Fallback();
    };

    void initPlayback();

    return () => {
      cancelled = true;
      if (hlsInstance) {
        hlsInstance.destroy();
        hlsInstance = null;
      }
      video.removeAttribute("src");
      video.load();
    };
  }, [hlsUrl, desktopMp4Url, mobileMp4Url]);

  return (
    <section
      aria-label="Hitech Enviro Solutions Aerial Facility Video"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className="relative h-[54vh] min-h-[300px] max-h-[520px] w-full select-none overflow-hidden bg-[#071426] sm:h-[72vh] sm:max-h-[760px] lg:h-[calc(100vh-92px)] lg:min-h-[540px] lg:max-h-[880px]"
    >
      {/* Immediate High-Resolution Aerial Poster (Zero Layout Shift & Graceful Fallback) */}
      <Image
        src="/videos/hitech-aerial-poster.jpg"
        alt="Hitech Enviro Solutions — Aerial View of Industrial Manufacturing & Environmental Engineering Facility"
        fill
        priority
        sizes="100vw"
        draggable={false}
        className="pointer-events-none object-cover object-[52%_48%]"
      />

      {/* Adaptive Combined DJI Aerial Video (1080p / 720p / 480p HLS + MP4 fallback) */}
      {!videoFailed && (
        <video
          ref={videoRef}
          poster="/videos/hitech-aerial-poster.jpg"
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
          onLoadedData={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onEnded={() => {
            const v = videoRef.current;
            if (v) {
              v.currentTime = 0;
              v.play().catch(() => {});
            }
          }}
          onError={() => {
            setVideoFailed(true);
            setVideoReady(false);
          }}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[52%_48%] transition-opacity duration-200 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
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
