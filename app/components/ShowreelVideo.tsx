"use client";

import { useRef, useState } from "react";

export default function ShowreelVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function handlePlay() {
    if (!videoRef.current) return;

    await videoRef.current.play();
    setIsPlaying(true);
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-black">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src="/videos/showreel.mp4"
        controls={isPlaying}
        playsInline
        preload="metadata"
      />

      {!isPlaying && (
        <>
          <div className="absolute inset-0 bg-black/40" />

          <button
            type="button"
            onClick={handlePlay}
            aria-label="Play showreel"
            className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E67E22] bg-black/60 text-4xl text-white transition hover:scale-110 hover:bg-[#E67E22]"
          >
            <span className="ml-2">▶</span>
          </button>
        </>
      )}
    </div>
  );
}