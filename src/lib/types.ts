export type DayCategory = "news" | "advert" | "photo" | "letter";

export interface AdventIllustration {
  motif:
    | "lights"
    | "department-store"
    | "market"
    | "transporter"
    | "hamper"
    | "carols"
    | "mansion"
    | "arcade"
    | "santa"
    | "cathedral"
    | "radio"
    | "party"
    | "tree"
    | "tailor"
    | "castle"
    | "railway"
    | "bakery"
    | "snow"
    | "park"
    | "theatre"
    | "highstreet"
    | "docks"
    | "clearance"
    | "bells";
  accent: string;
  caption: string;
  imageUrl?: string;
}

export interface AdventDayContent {
  day: number;
  category: DayCategory;
  era: string;
  title: string;
  location: string;
  summary: string;
  story: string[];
  highlights?: { heading: string; text: string }[];
  sourceNote: string;
  sourceUrl?: string;
  illustration: AdventIllustration;
}

export type CalendarWindowView =
  | {
      day: number;
      unlocked: true;
      category: DayCategory;
      era: string;
      title: string;
      location: string;
      summary: string;
    }
  | {
      day: number;
      unlocked: false;
      unlocksAtIso: string;
    };

export interface CalendarState {
  seasonYear: number;
  unlockedUpToDay: number;
  londonDateLabel: string;
  nextUnlockDay: number | null;
  nextUnlockAtIso: string | null;
  serverNowIso: string;
}
