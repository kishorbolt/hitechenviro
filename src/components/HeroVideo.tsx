"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface HeroVideoProps {
  desktopUrl: string;
  mobileUrl: string;
}

type ClientPlaybackMode = "desktop" | "mobile" | "off" | "ssr";

function subscribeNoop() {
  return () => {};
}

function getClientPlaybackMode(): ClientPlaybackMode {
  if (typeof window === "undefined") return "ssr";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const navConn = (
    navigator as Navigator & { connection?: NetworkInformationLike }
  ).connection;
  const saveData = Boolean(navConn?.saveData);
  const verySlowNetwork =
    navConn?.effectiveType === "slow-2g" || navConn?.effectiveType === "2g";

  if (prefersReducedMotion || saveData || verySlowNetwork) {
    return "off";
  }

  const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;
  const isConstrained3g = navConn?.effectiveType === "3g";
  return isMobileViewport || isConstrained3g ? "mobile" : "desktop";
}

function getServerPlaybackMode(): ClientPlaybackMode {
  return "ssr";
}

export function HeroVideo({ desktopUrl, mobileUrl }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const refreshedOnceRef = useRef(false);

  const playbackMode = useSyncExternalStore(
    subscribeNoop,
    getClientPlaybackMode,
    getServerPlaybackMode
  );

  const [overrideUrl, setOverrideUrl] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const activeSrc =
    overrideUrl ??
    (playbackMode === "mobile"
      ? mobileUrl
      : playbackMode === "desktop"
      ? desktopUrl
      : null);

  // Start muted inline playback immediately once activeSrc is mounted
  useEffect(() => {
    const video = videoRef.current;
    if (!activeSrc || !video || videoFailed) return;

    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay blocked by browser policy; high-quality poster remains visible
      });
    }
  }, [activeSrc, videoFailed]);

  const handleVideoError = async () => {
    if (!refreshedOnceRef.current && (playbackMode === "mobile" || playbackMode === "desktop")) {
      refreshedOnceRef.current = true;
      try {
        const res = await fetch(`/api/media/token?v=${playbackMode}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const data = (await res.json()) as { url?: string };
          if (data.url) {
            setOverrideUrl(data.url);
            return;
          }
        }
      } catch {
        // Fall through to graceful poster fallback
      }
    }
    setVideoFailed(true);
    setVideoReady(false);
  };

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

      {/* Complete Combined DJI Aerial Video (1080p Desktop / 720p Mobile, never both) */}
      {!videoFailed && activeSrc && (
        <video
          ref={videoRef}
          src={activeSrc}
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
          onCanPlay={() => {
            setVideoReady(true);
            const v = videoRef.current;
            if (v && v.paused) {
              v.play().catch(() => {});
            }
          }}
          onPlaying={() => setVideoReady(true)}
          onEnded={() => {
            const v = videoRef.current;
            if (v) {
              v.currentTime = 0;
              v.play().catch(() => {});
            }
          }}
          onError={() => {
            void handleVideoError();
          }}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[52%_48%] transition-opacity duration-300 ${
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
