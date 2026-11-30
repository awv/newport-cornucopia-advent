import { timingSafeEqual } from "node:crypto";
import type { CalendarState } from "./types";

export const LONDON_TIMEZONE = "Europe/London";
export const TOTAL_ADVENT_DAYS = 24;

// Strict server-side Europe/London date gating enabled.
export const TEMPORARILY_UNLOCK_ALL = false;

export function isValidPreviewToken(token?: string | null): boolean {
  const expected = process.env.ADMIN_PREVIEW_TOKEN?.trim();
  if (!expected || !token) return false;

  const a = Buffer.from(token.trim());
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

interface LondonDateParts {
  year: number;
  month: number;
  day: number;
}

/**
 * Resolves the authoritative server timestamp.
 * In non-production environments, ADVENT_PREVIEW_DATE (e.g. "2026-12-08")
 * can be used to test specific December days without weakening production gating.
 */
export function getEffectiveNow(now?: Date): Date {
  if (now) {
    return now;
  }

  if (
    process.env.NODE_ENV !== "production" &&
    process.env.ADVENT_PREVIEW_DATE
  ) {
    const raw = process.env.ADVENT_PREVIEW_DATE.trim();
    const isoCandidate = /^\d{4}-\d{2}-\d{2}$/.test(raw)
      ? `${raw}T12:00:00.000Z`
      : raw;
    const parsed = new Date(isoCandidate);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }

  return new Date();
}

export function getLondonDateParts(date: Date): LondonDateParts {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: LONDON_TIMEZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });

  const parts = formatter.formatToParts(date);
  const year = Number(parts.find((p) => p.type === "year")?.value);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);

  return { year, month, day };
}

/**
 * In December, Europe/London is GMT (UTC+0), so midnight in Newport
 * corresponds directly to 00:00:00.000Z on that date.
 */
export function getUnlockTimestampIso(day: number, seasonYear: number): string {
  const paddedDay = String(day).padStart(2, "0");
  return `${seasonYear}-12-${paddedDay}T00:00:00.000Z`;
}

export function getLondonCalendarState(now?: Date): CalendarState {
  const effectiveNow = getEffectiveNow(now);
  const { year, month, day } = getLondonDateParts(effectiveNow);

  const seasonYear = year;
  let unlockedUpToDay = 0;

  if (TEMPORARILY_UNLOCK_ALL && !now) {
    unlockedUpToDay = TOTAL_ADVENT_DAYS;
  } else if (month === 12) {
    unlockedUpToDay = Math.min(TOTAL_ADVENT_DAYS, Math.max(0, day));
  }

  const nextUnlockDay =
    unlockedUpToDay < TOTAL_ADVENT_DAYS ? unlockedUpToDay + 1 : null;
  const nextUnlockAtIso =
    nextUnlockDay !== null
      ? getUnlockTimestampIso(nextUnlockDay, seasonYear)
      : null;

  const londonDateLabel = new Intl.DateTimeFormat("en-GB", {
    timeZone: LONDON_TIMEZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(effectiveNow);

  return {
    seasonYear,
    unlockedUpToDay,
    londonDateLabel,
    nextUnlockDay,
    nextUnlockAtIso,
    serverNowIso: effectiveNow.toISOString(),
  };
}

export function isDayUnlocked(day: number, now?: Date): boolean {
  if (!Number.isInteger(day) || day < 1 || day > TOTAL_ADVENT_DAYS) {
    return false;
  }
  const { unlockedUpToDay } = getLondonCalendarState(now);
  return day <= unlockedUpToDay;
}
