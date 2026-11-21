import type { Room } from "./rooms";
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