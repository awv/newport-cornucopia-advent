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
        <div className="flex min-h-screen items-center justify-center bg-[#0b1715] text-sm text-[#d4a853]">
          Preparing Newport Cornucopia Advent Calendar…
        </div>
      }
    >
      <AdventCalendarLoader searchParams={searchParams} />
    </Suspense>
  );
}
