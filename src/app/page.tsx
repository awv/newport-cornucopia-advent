import { Suspense } from "react";
import { connection } from "next/server";
import { ADVENT_DAYS } from "@/data/calendar-days";
import { AdventCalendar } from "@/components/AdventCalendar";
import {
  getLondonCalendarState,
  getUnlockTimestampIso,
} from "@/lib/date-gate";
import type { CalendarWindowView } from "@/lib/types";

async function AdventCalendarLoader() {
  await connection();
  const calendarState = getLondonCalendarState();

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

  return <AdventCalendar initialState={calendarState} windows={windows} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0b1715] text-sm text-[#d4a853]">
          Preparing Newport Cornucopia Advent Calendar…
        </div>
      }
    >
      <AdventCalendarLoader />
    </Suspense>
  );
}
