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
}

const STORAGE_KEY = "newport-cornucopia-opened-days-v1";
const STORAGE_EVENT = "newport-advent-storage";
const FEATURED_DAYS = new Set([2, 7, 13, 24]);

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

export function AdventCalendar({ initialState, windows }: AdventCalendarProps) {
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
        const res = await fetch(`/api/day/${day}`, { cache: "no-store" });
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
    [markDayOpened]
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

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Snowfall paused={snowPaused} />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Festive Almanac Header */}
        <header className="mb-8 rounded-2xl border border-[#d4a853]/35 bg-[#10211d]/85 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d4a853]">
                Newport, South Wales • Festive Almanac
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#f6efe2] sm:text-5xl">
                Newport Cornucopia Advent
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#c6d3ce] sm:text-base">
                Return each day from December 1 to 24 to unseal a new window of
                Newport&apos;s Christmas past—historic photographs, vintage local
                adverts, and festive stories from across the city.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-[#d4a853]/30 bg-[#0b1715]/80 px-4 py-2.5 text-right">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9ab0a9]">
                  {initialState.londonDateLabel}
                </p>
                {initialState.nextUnlockDay !== null && countdownText ? (
                  <p className="mt-0.5 text-sm font-semibold text-[#f0cc7a]">
                    Window {initialState.nextUnlockDay} unlocks in {countdownText}
                  </p>
                ) : (
                  <p className="mt-0.5 text-sm font-semibold text-[#f0cc7a]">
                    All 24 Christmas windows unlocked
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSnowPaused((p) => !p)}
                className="rounded-xl border border-[#2f4f47] bg-[#142924] px-3.5 py-2.5 text-xs font-semibold text-[#dce6e2] transition-colors hover:border-[#d4a853]/50 hover:bg-[#1a342e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0cc7a]"
              >
                {snowPaused ? "Play Snow" : "Pause Snow"}
              </button>
            </div>
          </div>

          {/* Progress & Legend */}
          <div className="mt-6 flex flex-col gap-3 border-t border-[#244039] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d4a853]">
                Unlocked: {initialState.unlockedUpToDay} / 24
              </span>
              <span className="text-xs text-[#8fa59e]">•</span>
              <span className="text-xs text-[#c6d3ce]">
                Opened by you: {openedDays.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#b7c7c2]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#f0cc7a]" />
                Available to open
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#9e2a2b]" />
                Sealed until midnight UK
              </span>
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
            {windows.map((windowData) => (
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
