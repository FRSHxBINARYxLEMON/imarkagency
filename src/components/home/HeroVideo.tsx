"use client";

import { useState } from "react";

export default function HeroVideo() {
  const [loaded, setLoaded] = useState(false);

  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      tabIndex={-1}
      onCanPlay={() => setLoaded(true)}
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full object-cover mix-blend-multiply transition-opacity duration-1000 motion-reduce:hidden ${
        loaded ? "opacity-[0.15]" : "opacity-0"
      }`}
    >
      <source src="/vid/globe-3d-spin.mp4" type="video/mp4" />
    </video>
  );
}
