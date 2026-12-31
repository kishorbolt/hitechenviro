"use client";

import Hls from "hls.js";
import { useEffect, useRef, useState } from "react";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface HeroVideoProps {
  initialSrc: string;
  hlsUrl: string;
  desktopMp4Url: string;
  mobileMp4Url: string;
}

export function HeroVideo({
  initialSrc,
  hlsUrl,
  desktopMp4Url,
  mobileMp4Url,
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playbackFailed, setPlaybackFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    let hls: Hls | null = null;
    let usingHls = initialSrc === hlsUrl;
    let stallTimer: number | null = null;
    let mediaRecoveryAttempts = 0;
    let networkRecoveryAttempts = 0;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const attemptPlay = () => {
      if (cancelled) return;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay blocked by strict browser policy
        });
      }
    };

    // Ensure immediate playback if browser paused before hydration
    if (video.paused && video.readyState >= 2) {
      attemptPlay();
    } else if (video.paused) {
      attemptPlay();
    }

    const navConn = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection;
    const isPhone = window.matchMedia("(max-width: 639px)").matches;
    const isSlowNetwork =
      Boolean(navConn?.saveData) ||
      navConn?.effectiveType === "slow-2g" ||
      navConn?.effectiveType === "2g" ||
      navConn?.effectiveType === "3g";

    const activateAdaptiveHls = (resumeTime = 0) => {
      if (cancelled || usingHls || !Hls.isSupported()) return;
      usingHls = true;

      if (stallTimer !== null) {
        window.clearTimeout(stallTimer);
        stallTimer = null;
      }

      const instance = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        startLevel: isPhone || isSlowNetwork ? 0 : 1,
        capLevelToPlayerSize: isPhone,
        startFragPrefetch: true,
        abrEwmaDefaultEstimate:
          isPhone || isSlowNetwork ? 950_000 : 3_200_000,
        abrBandWidthFactor: 0.85,
        abrBandWidthUpFactor: 0.7,
        maxBufferLength: 16,
        maxMaxBufferLength: 32,
        maxBufferSize: 28 * 1000 * 1000,
        backBufferLength: 10,
        manifestLoadingMaxRetry: 3,
        levelLoadingMaxRetry: 3,
        fragLoadingMaxRetry: 4,
      });

      hls = instance;

      instance.on(Hls.Events.MANIFEST_PARSED, () => {
        if (resumeTime > 0.2 && Number.isFinite(resumeTime)) {
          video.currentTime = resumeTime;
        }
        attemptPlay();
      });

      instance.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal || cancelled) return;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && networkRecoveryAttempts < 2) {
          networkRecoveryAttempts += 1;
          instance.startLoad();
        } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR && mediaRecoveryAttempts < 2) {
          mediaRecoveryAttempts += 1;
          instance.recoverMediaError();
        } else {
          instance.destroy();
          hls = null;
          setPlaybackFailed(true);
        }
      });

      instance.loadSource(hlsUrl);
      instance.attachMedia(video);
    };

    // If user is on a slow mobile/3G connection, immediately switch to ABR HLS
    // (480p -> 720p -> 1080p) so playback never freezes on single-bitrate MP4
    if (isSlowNetwork && !usingHls && Hls.isSupported()) {
      activateAdaptiveHls(video.currentTime || 0);
    }

    // Only switch to mobile MP4 on narrow phones if no metadata has buffered yet
    if (
      !usingHls &&
      !isSlowNetwork &&
      isPhone &&
      initialSrc === desktopMp4Url &&
      video.readyState === 0
    ) {
      video.src = mobileMp4Url;
      attemptPlay();
    }

    const onWaiting = () => {
      if (usingHls || stallTimer !== null || !Hls.isSupported()) return;
      stallTimer = window.setTimeout(() => {
        stallTimer = null;
        if (!cancelled && video.readyState < 3) {
          activateAdaptiveHls(video.currentTime || 0);
        }
      }, 2200);
    };

    const clearStallTimer = () => {
      if (stallTimer !== null) {
        window.clearTimeout(stallTimer);
        stallTimer = null;
      }
    };

    video.addEventListener("waiting", onWaiting);
    video.addEventListener("playing", clearStallTimer);
    video.addEventListener("canplaythrough", clearStallTimer);

    return () => {
      cancelled = true;
      clearStallTimer();
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("playing", clearStallTimer);
      video.removeEventListener("canplaythrough", clearStallTimer);
      if (hls) {
        hls.destroy();
        hls = null;
      }
    };
  }, [initialSrc, hlsUrl, desktopMp4Url, mobileMp4Url]);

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
          src={initialSrc}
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
            if (v && v.paused) {
              v.play().catch(() => {});
            }
          }}
          onEnded={() => {
            const v = videoRef.current;
            if (v) {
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
