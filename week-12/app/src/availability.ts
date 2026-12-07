import type { Booking, Room, Verdict } from "./types";
import { findProblems } from "./rules";

/**
 * AC1: 0 ≤ start < end ≤ 1440 and start must be after current time.
 * AC2: No booking longer than 120 minutes.
 * AC3: Reject when the selected room is blocked.
 * AC4: Reject overlap with existing bookings; touching endpoints are allowed.
 * AC5: Pure check — never mutates bookings.
 * The rule itself lives in rules.ts (shared with canBook); this function only words it.
 */
export function checkAvailability(
  roomId: string,
  start: number,
  end: number,
  currentTime: number,
  rooms: Room[],
  bookings: Booking[]
): Verdict {
  const reasons: string[] = [];
  const room = rooms.find((r) => r.id === roomId);

  const problems = findProblems({
    start,
    end,
    now: currentTime,
    blocked: room?.blocked ?? false,
    bookings: room ? bookings.filter((b) => b.roomId === roomId) : [],
  });

  for (const p of problems) {
    switch (p.kind) {
      case "missing-times":
        reasons.push("Start and end times are required.");
        break;
      case "before-day-start":
        reasons.push("Start time cannot be before 00:00.");
        break;
      case "after-day-end":
        reasons.push("End time cannot be later than 24:00.");
        break;
      case "not-before-end":
        reasons.push("Start time must be earlier than end time.");
        break;
      case "now-missing":
        reasons.push("Current time is required.");
        break;
      case "in-past":
        reasons.push("Start time must be after the current time.");
        break;
      case "too-long":
        reasons.push("Bookings may not exceed 120 minutes.");
        break;
      case "blocked":
        reasons.push(`"${room?.name}" is currently blocked and cannot be booked.`);
        break;
      case "overlap":
        reasons.push(
          `Overlaps existing booking by ${p.booking.bookedBy} (${fmt(p.booking.start)}–${fmt(p.booking.end)}).`
        );
        break;
    }
  }
  if (!room) reasons.push("Please select a room.");

  return reasons.length === 0 ? { kind: "available" } : { kind: "unavailable", reasons };
}

/** minutes-from-midnight -> "HH:MM" */
export function fmt(min: number): string {
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** "HH:MM" -> minutes-from-midnight, or NaN when unparseable */
export function parseTime(value: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return NaN;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return NaN;
  return h * 60 + m;
}
