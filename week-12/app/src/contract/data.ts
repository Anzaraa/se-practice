// Week 12 contract (README §3). Fictional data only, no real people.
export type ReasonCode =
  | "invalid_time"
  | "past_time"
  | "too_long"
  | "room_blocked"
  | "overlap"
  | "available";

export interface ContractBooking {
  readonly id: string;
  readonly start: number; // minutes after 00:00
  readonly end: number;
}

export const ROOM_NAME = "Room A-101";
export const MAX_DURATION = 120;
export const DAY_END = 24 * 60;

// Frozen: a check cannot change the bookings (SC5, T8).
export const CONTRACT_BOOKINGS: readonly ContractBooking[] = Object.freeze([
  Object.freeze({ id: "B1", start: 10 * 60, end: 11 * 60 }),
  Object.freeze({ id: "B2", start: 14 * 60, end: 15 * 60 }),
]);