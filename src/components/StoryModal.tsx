"use client";

import { useEffect, useRef } from "react";
import type { AdventDayContent, DayCategory } from "@/lib/types";
import { ArchivalIllustration } from "./ArchivalIllustration";

interface StoryModalProps {
  dayContent: AdventDayContent | null;
  loading: boolean;
  error: string | null;
  unlockedUpToDay: number;
  onClose: () => void;
  onNavigateDay: (day: number) => void;
}

const CATEGORY_LABELS: Record<DayCategory, string> = {
  news: "Monmouthshire Dispatch",
  advert: "Vintage Advertisement",
  photo: "Historic Newport Plate",
};

let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  const initialDisplay = getComputedStyle(probe).display;
  void initialDisplay;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

async function closeTopLayer(dialog: HTMLDialogElement) {
  if (!dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 1000)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  if (dialog.open) {
    dialog.close();
  }
}

export function StoryModal({
  dayContent,
  loading,
  error,
  unlockedUpToDay,
  onClose,
  onNavigateDay,
}: StoryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = loading || dayContent !== null || error !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.removeAttribute("data-closing");
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      void closeTopLayer(dialog);
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      void closeTopLayer(dialog).then(() => {
        onClose();
      });
    };

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("cancel", handleCancel);
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback for browsers without <dialog closedby="any">
    let removePointerFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          void closeTopLayer(dialog).then(() => onClose());
        }
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      removePointerFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("close", handleClose);
      removePointerFallback?.();
    };
  }, [onClose]);

  const handleCloseClick = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    void closeTopLayer(dialog).then(() => onClose());
  };

  const currentDay = dayContent?.day ?? 0;
  const hasPrev = currentDay > 1;
  const hasNext = currentDay > 0 && currentDay < unlockedUpToDay;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="story-dialog-title"
      className="story-dialog w-full"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="relative flex max-h-[88dvh] flex-col overflow-hidden rounded-md border-2 border-[#d4a853]/80 bg-[#f6efe2] text-[#1e1a16] shadow-[0_30px_70px_rgba(0,0,0,0.7)]">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#dccbb0] bg-[#efe3cd] px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            {dayContent && (
              <>
                <span className="inline-flex items-center rounded-full bg-[#9e2a2b] px-3 py-0.5 text-xs font-semibold text-[#f6efe2]">
                  December {dayContent.day}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6d593e]">
                  {CATEGORY_LABELS[dayContent.category]}
                </span>
              </>
            )}
            {loading && !dayContent && (
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6d593e]">
                Unsealing Keepsake…
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCloseClick}
            autoFocus
            aria-label="Close keepsake"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#c7b392] bg-[#f8f2e6] text-[#4b3d2c] transition-colors hover:bg-[#e5d5ba] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e2a2b]"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {loading && !dayContent && (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#d4a853] border-t-[#9e2a2b]" />
              <p className="mt-3 text-sm text-[#6b573e]">
                Fetching today&apos;s Newport archive…
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-[#9e2a2b]/30 bg-[#9e2a2b]/10 p-5 text-center">
              <h1
                id="story-dialog-title"
                className="font-display text-xl font-bold text-[#7c1d1e]"
              >
                Window Sealed
              </h1>
              <p className="mt-2 text-sm text-[#542424]">{error}</p>
            </div>
          )}

          {dayContent && (
            <article className="space-y-5">
              <header>
                <h1
                  id="story-dialog-title"
                  className="font-display text-2xl font-bold leading-tight text-[#1e1a16] sm:text-3xl"
                >
                  {dayContent.title}
                </h1>
                <p className="mt-1.5 text-sm font-medium text-[#6f5a40]">
                  {dayContent.location} • {dayContent.era}
                </p>
              </header>

              <ArchivalIllustration
                day={dayContent.day}
                category={dayContent.category}
                era={dayContent.era}
                location={dayContent.location}
                illustration={dayContent.illustration}
              />

              <div className="space-y-3.5 text-[15px] leading-relaxed text-[#2f271f] sm:text-base">
                {dayContent.story.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? "first-letter:font-display first-letter:float-left first-letter:mr-2.5 first-letter:mt-0.5 first-letter:text-4xl first-letter:font-bold first-letter:leading-none first-letter:text-[#8c2728]"
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {dayContent.highlights && dayContent.highlights.length > 0 && (
                <ul className="space-y-3 border-t border-[#dccbb0] pt-4">
                  {dayContent.highlights.map((item) => (
                    <li
                      key={item.heading}
                      className="rounded-lg border border-[#d9c7aa] bg-[#efe5d2]/70 px-4 py-3 text-[14.5px] leading-relaxed text-[#2f271f]"
                    >
                      <span className="font-display font-bold text-[#7c1d1e]">
                        {item.heading}:{" "}
                      </span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              )}

              <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#dccbb0] pt-3 text-xs font-medium text-[#756046]">
                <span>Source: {dayContent.sourceNote}</span>
                {dayContent.sourceUrl && (
                  <a
                    href={dayContent.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#8c2728] underline decoration-[#8c2728]/40 underline-offset-2 transition-colors hover:text-[#651718]"
                  >
                    View original archive →
                  </a>
                )}
              </footer>
            </article>
          )}
        </div>

        {/* Footer Navigation */}
        {dayContent && (
          <div className="flex items-center justify-between border-t border-[#dccbb0] bg-[#efe3cd] px-5 py-3 sm:px-7">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => onNavigateDay(currentDay - 1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b392] bg-[#f8f2e6] px-3 py-1.5 text-xs font-semibold text-[#3f3223] transition-colors hover:bg-[#e5d5ba] disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← Dec {currentDay - 1}
            </button>

            <span className="text-xs font-medium text-[#735e43]">
              Newport Cornucopia
            </span>

            <button
              type="button"
              disabled={!hasNext}
              onClick={() => onNavigateDay(currentDay + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b392] bg-[#f8f2e6] px-3 py-1.5 text-xs font-semibold text-[#3f3223] transition-colors hover:bg-[#e5d5ba] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Dec {currentDay + 1} →
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
