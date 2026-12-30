"use client";

import { useRef, useState } from "react";

export default function AboutVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handleStartPlayback = () => {
    setHasStarted(true);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {
          // User can press play using native controls if autoplay is blocked
        });
      }
    }, 50);
  };

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl bg-slate-900 border border-slate-200">
      <video
        ref={videoRef}
        className={`w-full h-full object-cover ${hasStarted ? "block" : "hidden"}`}
        controls
        playsInline
        preload="metadata"
        poster="/images/aboutpage/about_video.png"
      >
        <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!hasStarted && (
        <button
          type="button"
          onClick={handleStartPlayback}
          className="group relative w-full h-full block cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#48caed]"
          aria-label="Play SkillKwiz introduction video"
        >
          <img
            src="/images/aboutpage/about_video.png"
            alt="SkillKwiz overview video thumbnail"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="sr-only">Play video</span>
        </button>
      )}
    </div>
  );
}
