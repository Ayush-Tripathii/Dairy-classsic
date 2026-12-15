"use client";

import { useEffect, useRef } from "react";

export function HeroClient() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Sync header nav contrast over dark video hero before scroll
  useEffect(() => {
    document.documentElement.dataset.heroTheme = "dark";
    return () => {
      delete document.documentElement.dataset.heroTheme;
    };
  }, []);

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
      className="relative h-[100svh] min-h-[540px] w-full overflow-hidden bg-[#160A06]"
    >
      <video
        ref={videoRef}
        src="/videos/hero-showcase.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-cover object-center"
      />
      {/* Subtle top scrim so header navigation stays legible over bright video frames */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent"
      />
    </section>
  );
}
