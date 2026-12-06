import type { Room } from "./rooms";
import { fmt } from "./time";
export interface Interval {
  start: number;
  end: number;
}

export interface CanBookInput {
  start: number; // minutes after midnight
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
}

const MAX_BOOKING_MINUTES = 120;
const DAY_END = 1440;

// Conditions copied unchanged from checkAvailability() in availability.ts
export function canBook({ start, end, now, blocked, bookings }: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}): boolean {
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (!(start > now)) return false;
  if (end - start > 120) return false;
  if (blocked) return false;
  for (const b of bookings) {
    if (start < b.end && end > b.start) return false;
  }
  // keep the room's list current with the slot that was just found free
  return true;
}

// F3, F5: find the chosen room and decide with ITS blocked status and ITS bookings.
// An unknown id is not available. Nothing is changed (AC5).
export function checkRoom(
  rooms: Room[],
  roomId: string,
  request: { start: number; end: number; now: number }
): boolean {
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return false;
  return canBook({
    start: request.start,
    end: request.end,
    now: request.now,
    blocked: room.blocked,
    bookings: room.bookings,
  });
}

// AC6: words the reasons for the page. It never decides: an available room gets no reasons,
// and the overlap test asks canBook about one booking at a time instead of repeating the rule.
export function explainRoom(
  rooms: Room[],
  roomId: string,
  request: { start: number; end: number; now: number }
): string[] {
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return ["Select a room from the list."];
  if (checkRoom(rooms, roomId, request)) return [];

  const { start, end, now } = request;
  const reasons: string[] = [];
  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    reasons.push("Enter both a start and an end time.");
  } else {
    if (start >= end) reasons.push("The end time must be after the start time.");
    if (start <= now) reasons.push("The start time must be after the current time.");
    if (end - start > MAX_BOOKING_MINUTES) reasons.push("A booking may last at most 120 minutes.");
    if (start < 0 || end > DAY_END) reasons.push("The booking must stay within one day.");
  }
  if (room.blocked) reasons.push(`${room.name} is blocked and cannot be booked.`);

  const timeIsValid = canBook({ start, end, now, blocked: false, bookings: [] });
  if (timeIsValid && !room.blocked) {
    for (const b of room.bookings) {
      if (!canBook({ start, end, now, blocked: false, bookings: [b] })) {
        reasons.push(`Overlaps the existing booking ${fmt(b.start)}-${fmt(b.end)}.`);
      }
    }
  }
  return reasons.length ? reasons : ["This interval cannot be booked."];
}
