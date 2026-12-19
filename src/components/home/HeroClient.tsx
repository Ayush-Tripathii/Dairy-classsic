"use client";

import { useEffect, useRef } from "react";

export function HeroClient() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Ensure autoplay starts reliably across desktop & mobile browsers
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }, []);

  return (
    <section
      aria-label="Dairy Classic showcase"
      className="relative w-full bg-surface pt-[var(--header-h)]"
    >
      <div className="relative w-full overflow-hidden bg-[#1E0D06]">
        <video
          ref={videoRef}
          src="/videos/hero-showcase-v4.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="block h-auto w-full"
        />
      </div>
    </section>
  );
}
