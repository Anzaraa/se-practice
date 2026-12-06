// The availability rule (AC1-AC5) in one place: a small, pure module.
// No clock, no DOM, no state; the bookings array is only read, never changed (AC5).
// canBook (booking.ts) and checkAvailability (availability.ts) both use findProblems,
// so the decision and the messages can no longer disagree (risk R1).

export const MAX_BOOKING_MINUTES = 120;
export const DAY_END = 1440;

export interface Interval {
  start: number; // minutes after midnight
  end: number;
}

export interface RuleInput<B extends Interval = Interval> {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: readonly B[];
}

export type Problem<B extends Interval = Interval> =
  | { kind: "missing-times" }
  | { kind: "before-day-start" }
  | { kind: "after-day-end" }
  | { kind: "not-before-end" }
  | { kind: "now-missing" }
  | { kind: "in-past" }
  | { kind: "too-long" }
  | { kind: "blocked" }
  | { kind: "overlap"; booking: B };

/** Every reason the request cannot be booked; an empty list means Available. */
export function findProblems<B extends Interval>({
  start,
  end,
  now,
  blocked,
  bookings,
}: RuleInput<B>): Problem<B>[] {
  const problems: Problem<B>[] = [];
  const finite = Number.isFinite(start) && Number.isFinite(end);

  // AC1 - a valid interval inside the day, after the current time
  if (!finite) {
    problems.push({ kind: "missing-times" });
  } else {
    if (start < 0) problems.push({ kind: "before-day-start" });
    if (end > DAY_END) problems.push({ kind: "after-day-end" });
    if (start >= end) problems.push({ kind: "not-before-end" });
    if (Number.isNaN(now)) problems.push({ kind: "now-missing" });
    else if (start <= now && start < end) problems.push({ kind: "in-past" });
  }

  // AC2 - at most 120 minutes
  if (finite && end - start > MAX_BOOKING_MINUTES) problems.push({ kind: "too-long" });

  // AC3 - a blocked room
  if (blocked) problems.push({ kind: "blocked" });

  // AC4 - overlaps are rejected, touching endpoints are allowed
  const validInterval = finite && 0 <= start && start < end && end <= DAY_END;
  if (!blocked && validInterval) {
    for (const b of bookings) {
      if (start < b.end && end > b.start) problems.push({ kind: "overlap", booking: b });
    }
  }

  return problems;
}
