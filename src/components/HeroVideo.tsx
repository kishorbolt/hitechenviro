"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

export function HeroVideo() {
  const containerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const navConn = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection;
    const saveData = Boolean(navConn?.saveData);
    const verySlowNetwork =
      navConn?.effectiveType === "slow-2g" || navConn?.effectiveType === "2g";

    // On reduced-motion, Data Saver, or ultra-slow 2G networks, stay on crisp poster
    if (prefersReducedMotion || saveData || verySlowNetwork) {
      return;
    }

    let cancelled = false;
    const target = containerRef.current;

    const requestSignedStream = async () => {
      if (cancelled) return;
      const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;
      const isConstrained3g = navConn?.effectiveType === "3g";
      const variant = isMobileViewport || isConstrained3g ? "mobile" : "desktop";

      try {
        const res = await fetch(`/api/media/token?v=${variant}`, {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Token fetch failed");
        const data = (await res.json()) as { url?: string };
        if (!cancelled && data.url) {
          setStreamUrl(data.url);
        }
      } catch {
        if (!cancelled) {
          setVideoFailed(true);
        }
      }
    };

    const scheduleFetch = () => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(
          () => {
            void requestSignedStream();
          },
          { timeout: 800 }
        );
      } else {
        setTimeout(() => {
          void requestSignedStream();
        }, 200);
      }
    };

    if (!target || !("IntersectionObserver" in window)) {
      scheduleFetch();
      return () => {
        cancelled = true;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          scheduleFetch();
          observer.disconnect();
        }
      },
      { rootMargin: "120px", threshold: 0.05 }
    );

    observer.observe(target);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!streamUrl || !video || videoFailed) return;

    video.load();
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay blocked by browser policy; crisp factory poster remains visible
        setVideoReady(false);
      });
    }
  }, [streamUrl, videoFailed]);

  return (
    <section
      ref={containerRef}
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

      {/* Deferred Token-Signed Adaptive Video Stream (1080p Desktop / 720p Mobile) */}
      {!videoFailed && (
        <video
          ref={videoRef}
          poster="/videos/hitech-aerial-poster.jpg"
          preload="none"
          controls={false}
          controlsList="nodownload noplaybackrate noremoteplayback"
          disablePictureInPicture
          disableRemotePlayback
          muted
          loop
          playsInline
          autoPlay={Boolean(streamUrl)}
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => {
            setVideoFailed(true);
            setVideoReady(false);
          }}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[52%_48%] transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          {streamUrl && <source src={streamUrl} type="video/mp4" />}
        </video>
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
