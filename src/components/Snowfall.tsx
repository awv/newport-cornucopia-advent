"use client";

import type { CSSProperties } from "react";

interface SnowfallProps {
  paused: boolean;
}

const FLAKES = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  size: 3 + (i % 4) * 1.5,
  duration: `${10 + (i % 7) * 2.2}s`,
  delay: `${-((i * 1.7) % 12)}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 8)}px`,
  opacity: 0.25 + (i % 4) * 0.12,
}));

export function Snowfall({ paused }: SnowfallProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${
        paused ? "snow-paused" : ""
      }`}
    >
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake absolute top-0 rounded-full bg-[#f6efe2]"
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              "--snow-duration": flake.duration,
              "--snow-delay": flake.delay,
              "--snow-drift": flake.drift,
              "--snow-opacity": flake.opacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
