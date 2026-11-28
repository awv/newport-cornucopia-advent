"use client";

import type { CSSProperties } from "react";

interface SnowfallProps {
  paused: boolean;
}

const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  size: 10 + (i % 4) * 3,
  duration: `${11 + (i % 7) * 2.1}s`,
  delay: `${-((i * 1.7) % 12)}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (16 + (i % 5) * 8)}px`,
  opacity: 0.28 + (i % 4) * 0.14,
}));

export function Snowfall({ paused }: SnowfallProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden select-none ${
        paused ? "snow-paused" : ""
      }`}
    >
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake absolute top-0 text-[#f6efe2]"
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
        >
          <svg
            viewBox="0 0 24 24"
            className="h-full w-full"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M12 2v20M3.34 7l17.32 10M20.66 7L3.34 17" />
            <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5" />
            <path d="M4.2 10l3.2-.6-.9-3.1M19.8 14l-3.2.6.9 3.1" />
            <path d="M19.8 10l-3.2-.6.9-3.1M4.2 14l3.2.6-.9 3.1" />
          </svg>
        </span>
      ))}
    </div>
  );
}
