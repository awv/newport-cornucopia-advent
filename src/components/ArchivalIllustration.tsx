import Image from "next/image";
import type { AdventIllustration, DayCategory } from "@/lib/types";

interface ArchivalIllustrationProps {
  day: number;
  category: DayCategory;
  era: string;
  location: string;
  illustration: AdventIllustration;
}

const CATEGORY_FRAME_LABEL: Record<DayCategory, string> = {
  news: "SOUTH WALES ARCHIVE • PRESS DISPATCH",
  advert: "COMMERCIAL STREET • VINTAGE ADVERT",
  photo: "NEWPORT CORNUCOPIA • HISTORIC PLATE",
};

export function ArchivalIllustration({
  day,
  category,
  era,
  location,
  illustration,
}: ArchivalIllustrationProps) {
  if (illustration.imageUrl) {
    return (
      <figure className="relative overflow-hidden rounded-lg border border-[#c9b38c] bg-[#ebe0ca] p-2.5 shadow-inner">
        <div className="relative overflow-hidden rounded border border-[#b49c73] bg-[#e5d6ba]">
          <Image
            src={illustration.imageUrl}
            alt={illustration.caption}
            width={1600}
            height={900}
            sizes="(max-width: 768px) 90vw, 680px"
            priority
            className="block h-auto max-h-[55dvh] w-full object-contain sepia-[0.14]"
          />
        </div>
        <figcaption className="mt-2 flex items-center justify-between gap-3 text-xs text-[#5b4c39]">
          <span className="italic">{illustration.caption}</span>
          <span className="shrink-0 font-semibold uppercase tracking-wider text-[#7c6548]">
            {era}
          </span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="relative overflow-hidden rounded-lg border border-[#c9b38c] bg-[#efe5d0] p-3 shadow-inner">
      <div
        className="relative flex h-48 flex-col justify-between overflow-hidden rounded border border-[#b69f78] p-4 sm:h-56"
        style={{
          background: `radial-gradient(circle at 80% 20%, ${illustration.accent}24, transparent 55%), linear-gradient(135deg, #f8f2e4 0%, #e7d8bc 100%)`,
        }}
      >
        {/* Decorative corner ornaments */}
        <div className="flex items-center justify-between border-b border-[#b69f78]/60 pb-2 text-[10px] font-semibold tracking-[0.18em] text-[#6d593e]">
          <span>{CATEGORY_FRAME_LABEL[category]}</span>
          <span>NO. {String(day).padStart(2, "0")}</span>
        </div>

        {/* Central motif engraving */}
        <div className="my-auto flex flex-col items-center justify-center py-2 text-center">
          <div
            className="mb-2.5 flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-sm"
            style={{
              borderColor: illustration.accent,
              backgroundColor: `${illustration.accent}18`,
              color: "#2b2118",
            }}
            aria-hidden="true"
          >
            <MotifGlyph motif={illustration.motif} />
          </div>
          <p className="font-display text-sm font-semibold tracking-wide text-[#2c2219] sm:text-base">
            {location}
          </p>
          <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-[#735e43]">
            {era}
          </p>
        </div>

        <div className="border-t border-[#b69f78]/60 pt-1.5 text-center text-[10px] uppercase tracking-[0.14em] text-[#7a6447]">
          Newport, South Wales • Festive Heritage Keep
        </div>
      </div>
      <figcaption className="mt-2 text-center text-xs italic text-[#5b4c39]">
        {illustration.caption}
      </figcaption>
    </figure>
  );
}

function MotifGlyph({ motif }: { motif: AdventIllustration["motif"] }) {
  switch (motif) {
    case "transporter":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 19h18M6 19V5l2 2v12M18 19V5l-2 2v12M4 8h16M10 12h4v4h-4z" />
        </svg>
      );
    case "cathedral":
    case "bells":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 3v3M8 10a4 4 0 0 1 8 0c0 4 2 6 2 6H6s2-2 2-6ZM10 19a2 2 0 0 0 4 0" />
        </svg>
      );
    case "tree":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 3l-5 6h3l-4 5h4l-3 4h10l-3-4h4l-4-5h3l-5-6ZM12 18v3" />
        </svg>
      );
    case "hamper":
    case "party":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9ZM2 10h20M12 10v10M8 6c0-1.5 2-2 4 0 2-2 4-1.5 4 0s-2 2.5-4 4c-2-1.5-4-2.5-4-4Z" />
        </svg>
      );
    case "railway":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="6" y="4" width="12" height="13" rx="2" />
          <path d="M6 11h12M9 17l-2 3M15 17l2 3M9 14h.01M15 14h.01" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 8.3l5-.7L12 3Z" />
        </svg>
      );
  }
}
