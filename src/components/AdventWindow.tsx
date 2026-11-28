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
};

const CATEGORY_BADGE_STYLES: Record<DayCategory, string> = {
  news: "bg-[#9e2a2b]/15 text-[#7f1f20] border-[#9e2a2b]/30",
  advert: "bg-[#d4a853]/25 text-[#6d4f16] border-[#b78a34]/40",
  photo: "bg-[#234e44]/15 text-[#183a32] border-[#234e44]/30",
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
        className={`group relative block h-48 w-full overflow-hidden rounded-xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0cc7a] sm:h-52 ${
          unlocked
            ? "cursor-pointer border-[#d4a853]/60 bg-[#f6efe2] shadow-[0_14px_30px_rgba(0,0,0,0.4)]"
            : "cursor-not-allowed border-[#2a4740] bg-[#0e1e1b] shadow-[0_10px_22px_rgba(0,0,0,0.35)]"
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

        {/* 3D Hinged Door */}
        <div
          data-open={isOpening ? "true" : "false"}
          data-ajar={unlocked && isOpened && !isOpening ? "true" : "false"}
          className={`advent-door absolute inset-0 flex flex-col justify-between rounded-xl p-4 ${
            unlocked
              ? isToday
                ? "border-2 border-[#f0cc7a] bg-gradient-to-br from-[#23453d] via-[#18322c] to-[#11241f] shadow-[inset_0_0_24px_rgba(240,204,122,0.18)]"
                : "border border-[#d4a853]/65 bg-gradient-to-br from-[#1d3b34] via-[#152c26] to-[#0f211c]"
              : "border border-[#27423b] bg-gradient-to-br from-[#122420] via-[#0e1c19] to-[#0a1512]"
          }`}
        >
          {/* Decorative inner brass border */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-2 rounded-lg border ${
              unlocked ? "border-[#d4a853]/35" : "border-[#2e4d45]/50"
            }`}
          />

          <div className="relative flex items-center justify-between">
            <span
              className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
                unlocked ? "text-[#e5c27b]" : "text-[#6f8a83]"
              }`}
            >
              {isToday ? "Today's Window" : unlocked ? "Unlocked" : "December"}
            </span>

            {unlocked ? (
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#f0cc7a] shadow-[0_0_10px_#f0cc7a]" />
            ) : (
              <span
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#9e2a2b]/85 text-[#f6efe2] shadow-sm"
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
              className={`font-display text-4xl font-bold tracking-tight sm:text-5xl ${
                unlocked
                  ? "text-[#f6efe2] drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
                  : "text-[#7a948c]"
              }`}
            >
              {day}
            </span>
          </div>

          <div className="relative flex items-center justify-between text-[11px]">
            {unlocked ? (
              <span className="font-medium text-[#e7c784]">
                {isOpened ? "Opened • View again" : "Tap to unseal"}
              </span>
            ) : (
              <span className="text-[#69827b]">Opens Dec {day}</span>
            )}
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full border ${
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
