"use client";

import type { CalendarWindowView, DayCategory } from "@/lib/types";

interface AdventWindowProps {
  windowData: CalendarWindowView;
  isOpened: boolean;
  isOpening: boolean;
  isShaking: boolean;
  isToday: boolean;
  featuredSpan?: boolean;
  onSelect: (windowData: CalendarWindowView) => void;
}

const CATEGORY_LABELS: Record<DayCategory, string> = {
  news: "News Story",
  advert: "Vintage Advert",
  photo: "Historic Photo",
  letter: "Reader Letter",
};

const CATEGORY_BADGE_STYLES: Record<DayCategory, string> = {
  news: "bg-[#9e2a2b]/15 text-[#7f1f20] border-[#9e2a2b]/30",
  advert: "bg-[#d4a853]/25 text-[#6d4f16] border-[#b78a34]/40",
  photo: "bg-[#234e44]/15 text-[#183a32] border-[#234e44]/30",
  letter: "bg-[#5b4636]/15 text-[#4a3728] border-[#5b4636]/30",
};

export function AdventWindow({
  windowData,
  isOpened,
  isOpening,
  isShaking,
  isToday,
  featuredSpan = false,
  onSelect,
}: AdventWindowProps) {
  const { day, unlocked } = windowData;

  return (
    <div
      className={`advent-perspective relative ${
        featuredSpan ? "sm:col-span-2" : ""
      } ${isShaking ? "advent-shake" : ""}`}
    >
      <button
        type="button"
        onClick={() => onSelect(windowData)}
        aria-label={
          unlocked
            ? `December ${day}: ${windowData.title}. ${
                isOpened ? "Already opened, read story" : "Unlocked, click to open"
              }`
            : `December ${day}: Sealed until December ${day}`
        }
        className={`group relative block h-48 w-full overflow-hidden rounded-[4px] border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0cc7a] sm:h-52 ${
          unlocked
            ? "cursor-pointer border-[#d4a853]/70 bg-[#f6efe2] shadow-[0_14px_30px_rgba(0,0,0,0.5)]"
            : "cursor-not-allowed border-[#2b423c] bg-[#0c1916] shadow-[0_10px_22px_rgba(0,0,0,0.4)]"
        }`}
      >
        {/* Inner Reveal Frame (visible behind the hinged door) */}
        {unlocked ? (
          <div className="flex h-full flex-col justify-between p-4 text-[#1e1a16]">
            <div className="flex items-start justify-between gap-2">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${
                  CATEGORY_BADGE_STYLES[windowData.category]
                }`}
              >
                {CATEGORY_LABELS[windowData.category]}
              </span>
              <span className="font-display text-xs font-semibold text-[#7b6549]">
                Dec {day}
              </span>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#836c4e]">
                {windowData.era}
              </p>
              <h2 className="font-display mt-0.5 line-clamp-2 text-base font-semibold leading-snug text-[#1e1a16] sm:text-lg">
                {windowData.title}
              </h2>
            </div>

            <div className="flex items-center justify-between border-t border-[#d8c7aa] pt-2 text-xs font-semibold text-[#8c2728]">
              <span>Read keepsake</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-4 text-center text-[#94aba4]">
            <span className="text-xs uppercase tracking-[0.2em]">Sealed</span>
          </div>
        )}

        {/* 3D Hinged Victorian Shutter */}
        <div
          data-open={isOpening ? "true" : "false"}
          data-ajar={unlocked && isOpened && !isOpening ? "true" : "false"}
          className={`advent-door absolute inset-0 flex flex-col justify-between rounded-[4px] p-4 ${
            unlocked
              ? isToday
                ? "border-2 border-[#f0cc7a] bg-gradient-to-b from-[#2c1518] via-[#1f1012] to-[#150b0d] shadow-[inset_0_0_28px_rgba(240,204,122,0.2)]"
                : "border border-[#d4a853]/65 bg-gradient-to-b from-[#1a332d] via-[#132621] to-[#0d1b18]"
              : "border border-[#274039] bg-gradient-to-b from-[#11221e] via-[#0d1a17] to-[#091311]"
          }`}
        >
          {/* Decorative inner gilt double-rule border */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-1.5 rounded-[2px] border ${
              unlocked ? "border-[#d4a853]/40" : "border-[#2b4840]/50"
            }`}
          />

          <div className="relative flex items-center justify-between">
            <span
              className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                unlocked ? "text-[#e5c27b]" : "text-[#6f8a83]"
              }`}
            >
              {isToday ? "Today" : "Dec"}
            </span>

            {unlocked ? (
              <span className="text-xs text-[#f0cc7a]" aria-hidden="true">
                ✦
              </span>
            ) : (
              <span
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#d4a853]/40 bg-[#8c2123] text-[#f6efe2] shadow-sm"
                aria-hidden="true"
              >
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10 2a4 4 0 00-4 4v2H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-1V6a4 4 0 00-4-4zm2 6V6a2 2 0 10-4 0v2h4z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            )}
          </div>

          <div className="relative my-auto flex flex-col items-center justify-center">
            <span
              className={`font-display flex h-16 w-16 items-center justify-center rounded-full border text-3xl font-bold tracking-tight sm:h-18 sm:w-18 sm:text-4xl ${
                unlocked
                  ? "border-[#d4a853]/50 bg-[#0b1614]/45 text-[#f6efe2] shadow-[inset_0_0_12px_rgba(212,168,83,0.18)]"
                  : "border-[#2a453e] bg-[#091311]/50 text-[#7a948c]"
              }`}
            >
              {day}
            </span>
          </div>

          <div className="relative flex items-center justify-between text-[11px]">
            {unlocked ? (
              <span className="font-medium italic text-[#e7c784]">
                {isOpened ? "Opened" : "Unopened"}
              </span>
            ) : (
              <span className="text-[#69827b]">Opens Dec {day}</span>
            )}
            <span
              aria-hidden="true"
              className={`h-2 w-2 rotate-45 border ${
                unlocked
                  ? "border-[#f0cc7a] bg-[#d4a853]"
                  : "border-[#3c5951] bg-[#1e332e]"
              }`}
              title="Brass latch"
            />
          </div>
        </div>
      </button>
    </div>
  );
}
