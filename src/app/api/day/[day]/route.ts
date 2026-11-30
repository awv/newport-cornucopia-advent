import { connection, NextResponse } from "next/server";
import { getAdventDay } from "@/data/calendar-days";
import {
  getLondonCalendarState,
  getUnlockTimestampIso,
  isDayUnlocked,
  isValidPreviewToken,
  TOTAL_ADVENT_DAYS,
} from "@/lib/date-gate";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
};

export async function GET(
  request: Request,
  context: { params: Promise<{ day: string }> }
) {
  await connection();
  const { day: rawDay } = await context.params;
  const day = Number(rawDay);
  const url = new URL(request.url);
  const hasValidPreview = isValidPreviewToken(url.searchParams.get("preview"));

  if (!Number.isInteger(day) || day < 1 || day > TOTAL_ADVENT_DAYS) {
    return NextResponse.json(
      { error: "Invalid calendar window. Choose a day between 1 and 24." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const state = getLondonCalendarState();

  if (!hasValidPreview && !isDayUnlocked(day)) {
    return NextResponse.json(
      {
        error: `Window ${day} is sealed until December ${day} (midnight UK time).`,
        day,
        unlocked: false,
        unlocksAtIso: getUnlockTimestampIso(day, state.seasonYear),
      },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const entry = getAdventDay(day);
  if (!entry) {
    return NextResponse.json(
      { error: "Calendar entry not found." },
      { status: 404, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    {
      unlocked: true,
      day: entry,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
