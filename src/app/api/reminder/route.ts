import { NextResponse } from "next/server";
import { getLondonCalendarState } from "@/lib/date-gate";

export async function GET() {
  const { seasonYear } = getLondonCalendarState();
  const uid = `newport-cornucopia-advent-${seasonYear}@newportcornucopia.co.uk`;
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Newport Cornucopia//Christmas Advent Calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${seasonYear}1201T080000Z`,
    `DTEND:${seasonYear}1201T081000Z`,
    `RRULE:FREQ=DAILY;UNTIL=${seasonYear}1224T235959Z`,
    "SUMMARY:Open Today's Newport Cornucopia Advent Window",
    "DESCRIPTION:Today's Victorian Christmas story from Newport, South Wales is now open at https://advent.newportcornucopia.co.uk",
    "URL:https://advent.newportcornucopia.co.uk",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Open today's Newport Cornucopia Advent window",
    "TRIGGER:-PT0M",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const icsBody = `${lines.join("\r\n")}\r\n`;

  return new NextResponse(icsBody, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="newport-cornucopia-advent-${seasonYear}.ics"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
