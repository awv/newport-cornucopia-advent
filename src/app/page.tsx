import { Suspense } from "react";
import { connection } from "next/server";
import { ADVENT_DAYS } from "@/data/calendar-days";
import { AdventCalendar } from "@/components/AdventCalendar";
import {
  getLondonCalendarState,
  getUnlockTimestampIso,
  isValidPreviewToken,
  TOTAL_ADVENT_DAYS,
} from "@/lib/date-gate";
import type { CalendarWindowView } from "@/lib/types";

async function AdventCalendarLoader({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const validPreviewToken = isValidPreviewToken(params.preview)
    ? params.preview?.trim()
    : undefined;

  const baseState = getLondonCalendarState();
  const calendarState = validPreviewToken
    ? {
        ...baseState,
        unlockedUpToDay: TOTAL_ADVENT_DAYS,
        nextUnlockDay: null,
        nextUnlockAtIso: null,
      }
    : baseState;

  const windows: CalendarWindowView[] = ADVENT_DAYS.map((entry) => {
    if (entry.day <= calendarState.unlockedUpToDay) {
      return {
        day: entry.day,
        unlocked: true,
        category: entry.category,
        era: entry.era,
        title: entry.title,
        location: entry.location,
        summary: entry.summary,
      };
    }

    return {
      day: entry.day,
      unlocked: false,
      unlocksAtIso: getUnlockTimestampIso(entry.day, calendarState.seasonYear),
    };
  });

  return (
    <AdventCalendar
      initialState={calendarState}
      windows={windows}
      previewToken={validPreviewToken}
    />
  );
}

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="victorian-backdrop flex min-h-screen items-center justify-center px-4">
          <div className="relative flex max-w-sm flex-col items-center rounded-[4px] border-2 border-[#d4a853]/55 bg-[#101f1b]/95 px-8 py-9 text-center shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-[2px] border border-[#d4a853]/30"
            />

            {/* Animated Victorian Lantern Medallion */}
            <div className="victorian-loader-glow relative mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#d4a853]/60 bg-gradient-to-b from-[#2b1417] to-[#140a0c] shadow-[0_0_24px_rgba(212,168,83,0.28)]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="victorian-loader-star h-8 w-8 text-[#f0cc7a]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2v3M9 6h6l1 3H8l1-3Z" />
                <path d="M8 9h8l-1 9H9L8 9Z" fill="rgba(240,204,122,0.18)" />
                <path d="M12 12v3M7 18h10M10 21h4" />
              </svg>
            </div>

            <p className="font-display text-xl font-bold tracking-wide text-[#f6efe2]">
              Newport Cornucopia
            </p>
            <p className="mt-1.5 text-xs italic tracking-wide text-[#e5c27b]">
              Preparing the Victorian Advent Almanack…
            </p>
          </div>
        </div>
      }
    >
      <AdventCalendarLoader searchParams={searchParams} />
    </Suspense>
  );
}
