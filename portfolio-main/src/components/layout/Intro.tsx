"use client";

import { useEffect, useRef, useState } from "react";

const CINEMATIC_FADE_MS = 2500;
const SKIP_FADE_MS = 800;
let hasPlayedThisSession = false;

export default function Intro() {
  const [isVisible, setIsVisible] = useState(true);
  const [isHiding, setIsHiding] = useState(false);
  const [isSkipped, setIsSkipped] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const isFadingRef = useRef(false);
  const hasTriggeredHoldRef = useRef(false);

  useEffect(() => {
    // Only skip intro if navigating client-side back to home. 
    // A hard refresh will play it again.
    if (hasPlayedThisSession) {
      setIsVisible(false);
      return;
    }
    hasPlayedThisSession = true;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const video = videoRef.current;
    if (video) {
      video.muted = false;
      video.volume = 1;
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          video.muted = true;
          setIsMuted(true);
          video.play().catch(() => {
            closeIntro(true);
          });
        });
      }
    }

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
    if (!isMuted && !isFadingRef.current && !hasTriggeredHoldRef.current) {
      video.volume = 1;
    }
  }, [isMuted]);

  const closeIntro = (skip = false) => {
    if (isFadingRef.current) return;
    isFadingRef.current = true;
    
    if (skip) setIsSkipped(true);
    setIsHiding(true);

    const fadeDuration = skip ? SKIP_FADE_MS : CINEMATIC_FADE_MS;
    const video = videoRef.current;
    
    if (video) {
      if (!video.muted && video.volume > 0) {
        const startVolume = video.volume;
        const startTime = performance.now();

        const fadeAudio = (time: number) => {
          if (!video) return;
          const elapsed = time - startTime;
          const progress = Math.min(elapsed / fadeDuration, 1);
          
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const newVolume = startVolume * (1 - easeOut);
          video.volume = Math.max(0, Math.min(1, newVolume));
          
          if (progress < 1) {
            requestAnimationFrame(fadeAudio);
          }
        };
        requestAnimationFrame(fadeAudio);
      }
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || isFadingRef.current || hasTriggeredHoldRef.current) return;

    // Look for the last 0.6 seconds of the video natively
    if (video.duration && video.currentTime >= video.duration - 0.6) {
      hasTriggeredHoldRef.current = true;
      
      // 1. Drop into extreme slow motion (0.1x speed). 
      // The remaining 0.6 seconds will now take 6 full seconds to play.
      video.playbackRate = 0.1;
      
      // 2. Start smoothly fading the audio immediately so it doesn't abruptly cut.
      if (!video.muted) {
        const startVolume = video.volume;
        const startTime = performance.now();
        const audioFadeDuration = 2000; // 2 second audio fade
        
        const fadeAudio = (time: number) => {
          if (!video || isFadingRef.current) return; // Yield to closeIntro if skip is clicked
          const elapsed = Math.max(0, time - startTime); // Prevent negative elapsed time
          const progress = Math.min(elapsed / audioFadeDuration, 1);
          const newVolume = startVolume * (1 - progress);
          video.volume = Math.max(0, Math.min(1, newVolume));
          if (progress < 1) requestAnimationFrame(fadeAudio);
        };
        requestAnimationFrame(fadeAudio);
      }
      
      // 3. Hold this final slow-motion moment on screen for an extra 1.5 seconds,
      // THEN trigger the majestic 2.5-second visual fade into the homepage.
      setTimeout(() => {
        closeIntro(false);
      }, 1500);
    }
  };

  const handleTransitionEnd = () => {
    if (!isHiding) return;

    setIsVisible(false);
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  };

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black ${
        isHiding ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        transition: `opacity ${isSkipped ? SKIP_FADE_MS : CINEMATIC_FADE_MS}ms ease-in-out`
      }}
      aria-hidden={!isVisible}
      onTransitionEnd={handleTransitionEnd}
    >
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/videos/intro.mp4"
          autoPlay
          muted={isMuted}
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => closeIntro(false)}
          onError={() => closeIntro(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-black/30 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,222,128,0.08),transparent_55%)] pointer-events-none" />
      </div>

      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 z-10">
        <button
          type="button"
          onClick={() => setIsMuted((current) => !current)}
          className="rounded-full border border-primary/25 bg-black/30 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-primary/90 backdrop-blur-md transition-all duration-300 hover:bg-primary/15 hover:border-primary/50 hover:text-primary mr-4"
        >
          {isMuted ? "Sound On" : "Mute"}
        </button>
        <button
          type="button"
          onClick={() => closeIntro(true)}
          className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-primary backdrop-blur-md transition-all duration-300 hover:bg-primary/20 hover:border-primary/60 hover:shadow-[0_0_30px_rgba(74,222,128,0.18)]"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
