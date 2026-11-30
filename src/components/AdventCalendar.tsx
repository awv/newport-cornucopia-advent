"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type {
  AdventDayContent,
  CalendarState,
  CalendarWindowView,
} from "@/lib/types";
import { AdventWindow } from "./AdventWindow";
import { Snowfall } from "./Snowfall";
import { StoryModal } from "./StoryModal";

interface AdventCalendarProps {
  initialState: CalendarState;
  windows: CalendarWindowView[];
  previewToken?: string;
}

const STORAGE_KEY = "newport-cornucopia-opened-days-v1";
const STORAGE_EVENT = "newport-advent-storage";
const FEATURED_DAYS = new Set([19, 2, 12, 24]);
const GRID_DAY_ORDER = [
  14, 3, 19, 7, 22,
  11, 2, 16, 5, 20,
  9, 1, 18, 12, 23,
  6, 15, 4, 21, 10, 17,
  8, 13, 24,
];

function subscribeOpenedDays(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getOpenedDaysSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getOpenedDaysServerSnapshot(): string {
  return "[]";
}

function formatCountdown(targetIso: string, nowMs: number): string {
  const diffMs = Math.max(0, new Date(targetIso).getTime() - nowMs);
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  }
  return `${String(hours).padStart(2, "0")}h ${String(minutes).padStart(
    2,
    "0"
  )}m ${String(seconds).padStart(2, "0")}s`;
}

export function AdventCalendar({
  initialState,
  windows,
  previewToken,
}: AdventCalendarProps) {
  const openedDaysRaw = useSyncExternalStore(
    subscribeOpenedDays,
    getOpenedDaysSnapshot,
    getOpenedDaysServerSnapshot
  );
  const openedDays = useMemo(() => {
    try {
      const parsed = JSON.parse(openedDaysRaw);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (d): d is number =>
            typeof d === "number" && d >= 1 && d <= initialState.unlockedUpToDay
        );
      }
    } catch {
      // Ignore malformed storage
    }
    return [];
  }, [openedDaysRaw, initialState.unlockedUpToDay]);

  const [openingDay, setOpeningDay] = useState<number | null>(null);
  const [shakingDay, setShakingDay] = useState<number | null>(null);
  const [sealedNotice, setSealedNotice] = useState<string | null>(null);
  const [snowPaused, setSnowPaused] = useState(false);
  const [nowMs, setNowMs] = useState(() =>
    new Date(initialState.serverNowIso).getTime()
  );

  // Story modal state
  const [activeDayContent, setActiveDayContent] =
    useState<AdventDayContent | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  // Live countdown ticker synced to server clock offset
  useEffect(() => {
    if (!initialState.nextUnlockAtIso) return;
    const serverOffset =
      new Date(initialState.serverNowIso).getTime() - Date.now();
    const interval = window.setInterval(() => {
      setNowMs(Date.now() + serverOffset);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [initialState.nextUnlockAtIso, initialState.serverNowIso]);

  const markDayOpened = useCallback(
    (day: number) => {
      if (openedDays.includes(day)) return;
      const next = [...openedDays, day];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event(STORAGE_EVENT));
      } catch {
        // Ignore storage errors
      }
    },
    [openedDays]
  );

  const fetchAndOpenDay = useCallback(
    async (day: number) => {
      setModalLoading(true);
      setModalError(null);
      setSealedNotice(null);

      try {
        const query = previewToken
          ? `?preview=${encodeURIComponent(previewToken)}`
          : "";
        const res = await fetch(`/api/day/${day}${query}`, { cache: "no-store" });
        const data = await res.json();

        if (!res.ok) {
          setActiveDayContent(null);
          setModalError(
            data?.error ?? `Window ${day} is sealed until December ${day}.`
          );
          return;
        }

        setActiveDayContent(data.day as AdventDayContent);
        markDayOpened(day);
      } catch {
        setModalError("Could not load today's keepsake. Please try again.");
      } finally {
        setModalLoading(false);
        setOpeningDay(null);
      }
    },
    [markDayOpened, previewToken]
  );

  const handleSelectWindow = useCallback(
    (windowData: CalendarWindowView) => {
      if (!windowData.unlocked) {
        setShakingDay(windowData.day);
        setSealedNotice(
          `Window ${windowData.day} is sealed until midnight on December ${windowData.day} (UK time).`
        );
        window.setTimeout(() => {
          setShakingDay((curr) => (curr === windowData.day ? null : curr));
        }, 480);
        return;
      }

      const alreadyOpened = openedDays.includes(windowData.day);
      if (alreadyOpened) {
        void fetchAndOpenDay(windowData.day);
        return;
      }

      // Play the 3D door swing before opening the modal
      setOpeningDay(windowData.day);
      window.setTimeout(() => {
        void fetchAndOpenDay(windowData.day);
      }, 360);
    },
    [fetchAndOpenDay, openedDays]
  );

  const handleCloseModal = useCallback(() => {
    setActiveDayContent(null);
    setModalError(null);
    setModalLoading(false);
  }, []);

  const countdownText = useMemo(() => {
    if (!initialState.nextUnlockAtIso) return null;
    return formatCountdown(initialState.nextUnlockAtIso, nowMs);
  }, [initialState.nextUnlockAtIso, nowMs]);

  const orderedWindows = useMemo(() => {
    const byDay = new Map(windows.map((w) => [w.day, w]));
    return GRID_DAY_ORDER.map((day) => byDay.get(day)).filter(
      (w): w is CalendarWindowView => w !== undefined
    );
  }, [windows]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Seamless fixed Victorian damask & candlelight backdrop */}
      <div aria-hidden="true" className="victorian-backdrop fixed inset-0 -z-10" />
      <Snowfall paused={snowPaused} />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Victorian Broadsheet Masthead */}
        <header className="relative mb-9 rounded-[4px] border-2 border-[#d4a853]/55 bg-gradient-to-b from-[#172823]/95 via-[#101f1b]/95 to-[#0c1714]/95 px-6 py-7 shadow-[0_24px_60px_rgba(0,0,0,0.6)] sm:px-10 sm:py-9">
          {/* Inner double-rule gilt border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-[2px] border border-[#d4a853]/30"
          />

          {/* Victorian holly corner sprigs */}
          <HollyCorner className="left-3.5 top-3.5" />
          <HollyCorner className="right-3.5 top-3.5 -scale-x-100" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3 text-[#d4a853]/80" aria-hidden="true">
              <span className="h-px w-12 bg-[#d4a853]/45 sm:w-20" />
              <span className="text-sm">✦</span>
              <span className="h-px w-12 bg-[#d4a853]/45 sm:w-20" />
            </div>

            <h1 className="font-display mt-3 text-4xl font-bold tracking-wide text-[#f6efe2] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-5xl">
              Newport Cornucopia
            </h1>
            <p className="font-display mt-1 text-base italic tracking-wide text-[#e5c27b] sm:text-lg">
              A Christmas Almanack of Historic Newport
            </p>

            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-[#cfd9d5] sm:text-[15px]">
              Open a window each day of Advent to step back into Newport&apos;s
              Victorian Christmases—featuring 19th-century newspaper stories,
              festive adverts, and winter scenes across the town.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 border-t border-[#d4a853]/25 pt-4 text-xs">
              <span className="rounded-[3px] border border-[#d4a853]/35 bg-[#0a1513]/80 px-3 py-1.5 font-medium text-[#e7c784]">
                {initialState.londonDateLabel}
                {initialState.nextUnlockDay !== null && countdownText
                  ? ` • Window ${initialState.nextUnlockDay} in ${countdownText}`
                  : " • All 24 Windows Open"}
              </span>

              <a
                href="/api/reminder"
                download
                className="rounded-[3px] border border-[#d4a853]/35 bg-[#2a1518] px-3 py-1.5 font-semibold text-[#f6efe2] transition-colors hover:border-[#d4a853]/70 hover:bg-[#3a1d21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0cc7a]"
              >
                Daily Reminder (.ics)
              </a>

              <button
                type="button"
                onClick={() => setSnowPaused((p) => !p)}
                className="rounded-[3px] border border-[#d4a853]/35 bg-[#162b25] px-3 py-1.5 font-semibold text-[#f0e6d2] transition-colors hover:border-[#d4a853]/70 hover:bg-[#1e3830] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0cc7a]"
              >
                {snowPaused ? "Play Snow" : "Pause Snow"}
              </button>
            </div>
          </div>
        </header>

        {/* Accessible live notice when user clicks a future locked door */}
        <div aria-live="polite" className="mb-5 min-h-8">
          {sealedNotice && (
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#9e2a2b]/60 bg-[#3a1516]/90 px-4 py-2 text-xs font-medium text-[#f8e6e6] shadow-md sm:text-sm">
              <span aria-hidden="true">🔒</span>
              <span>{sealedNotice}</span>
            </div>
          )}
        </div>

        {/* 24-Window Grid */}
        <section aria-label="24-day Advent Calendar">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {orderedWindows.map((windowData) => (
              <AdventWindow
                key={windowData.day}
                windowData={windowData}
                isOpened={openedDays.includes(windowData.day)}
                isOpening={openingDay === windowData.day}
                isShaking={shakingDay === windowData.day}
                isToday={
                  initialState.unlockedUpToDay > 0 &&
                  windowData.day === initialState.unlockedUpToDay
                }
                featuredSpan={FEATURED_DAYS.has(windowData.day)}
                onSelect={handleSelectWindow}
              />
            ))}

            {/* Stylised Victorian Christmas Greeting filling the space after Door 24 */}
            <aside
              aria-label="Victorian Christmas Greeting"
              className="relative col-span-2 flex h-48 flex-col items-center justify-center overflow-hidden rounded-[4px] border border-[#d4a853]/55 bg-gradient-to-b from-[#2b1417] via-[#1c0e10] to-[#12090b] p-5 text-center shadow-[0_14px_30px_rgba(0,0,0,0.45)] sm:col-span-3 sm:h-52 md:col-span-4 lg:col-span-2"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-[2px] border border-[#d4a853]/35"
              />
              <HollyCorner className="left-2 top-2 !h-7 !w-7" />
              <HollyCorner className="right-2 top-2 !h-7 !w-7 -scale-x-100" />

              <p className="relative text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d4a853]">
                ✦ Nadolig Llawen ✦
              </p>
              <p className="font-display relative mt-1.5 text-lg font-bold leading-snug text-[#f6efe2] sm:text-xl">
                A Merry Christmas
                <span className="block text-sm font-normal italic text-[#e5c27b]">
                  &amp; A Happy New Year
                </span>
              </p>
              <p className="relative mt-2 max-w-[16rem] text-[11px] leading-relaxed text-[#d9c9b4]">
                To all friends &amp; readers of Newport Cornucopia, from
                Victorian streets to your hearth.
              </p>
            </aside>
          </div>
        </section>

        <footer className="mt-12 border-t border-[#1e352f] pt-6 text-center text-xs text-[#889e97]">
          Newport Cornucopia • Celebrating the festive heritage of Newport, South Wales
        </footer>
      </main>

      <StoryModal
        dayContent={activeDayContent}
        loading={modalLoading}
        error={modalError}
        unlockedUpToDay={initialState.unlockedUpToDay}
        onClose={handleCloseModal}
        onNavigateDay={(targetDay) => void fetchAndOpenDay(targetDay)}
      />
    </div>
  );
}

function HollyCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`pointer-events-none absolute h-8 w-8 sm:h-10 sm:w-10 ${className}`}
      fill="none"
    >
      <path
        d="M6 16c6-2 10-6 12-12 2 6 6 8 11 8-4 4-4 8-2 12-5-2-9 0-12 4-1-5-4-9-9-12Z"
        fill="#2d5a43"
        stroke="#d4a853"
        strokeWidth="1"
        strokeOpacity="0.6"
      />
      <circle cx="17" cy="17" r="2.6" fill="#9e2a2b" />
      <circle cx="22" cy="14" r="2.2" fill="#b83335" />
      <circle cx="15" cy="22" r="2.2" fill="#9e2a2b" />
    </svg>
  );
}
