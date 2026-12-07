import { findProblems, type Interval } from "./rules";

export type { Interval };

export interface CanBookInput {
  start: number; // minutes after midnight
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
}

// Week 11: the six reason codes of the explanation contract, spelled exactly as in the README.
export const REASON_CODES = [
  "available",
  "invalid_time",
  "past_time",
  "too_long",
  "room_blocked",
  "overlap",
] as const;

export type ReasonCode = (typeof REASON_CODES)[number];

/**
 * Why the request is (not) bookable, as one deterministic code.
 * Same rules as canBook (findProblems), checked in the order of the contract:
 * invalid_time (AC1) -> past_time (AC1) -> too_long (AC2) -> room_blocked (AC3) -> overlap (AC4).
 * The code never comes from a model.
 */
export function availabilityReason(input: CanBookInput): ReasonCode {
  const kinds = new Set(findProblems(input).map((p) => p.kind));

  if (
    kinds.has("missing-times") ||
    kinds.has("before-day-start") ||
    kinds.has("after-day-end") ||
    kinds.has("not-before-end") ||
    kinds.has("now-missing") // without a current time the request cannot be checked as a valid one
  ) {
    return "invalid_time";
  }
  if (kinds.has("in-past")) return "past_time";
  if (kinds.has("too-long")) return "too_long";
  if (kinds.has("blocked")) return "room_blocked";
  if (kinds.has("overlap")) return "overlap";
  return "available";
}

// The decision: Available exactly when the shared rule finds no problem (F1: rules unchanged).
export function canBook(input: CanBookInput): boolean {
  return availabilityReason(input) === "available";
}