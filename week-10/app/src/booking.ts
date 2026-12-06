import { findProblems, type Interval } from "./rules";

export type { Interval };

export interface CanBookInput {
  start: number; // minutes after midnight
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
}

// The decision: Available exactly when the shared rule finds no problem.
export function canBook(input: CanBookInput): boolean {
  return findProblems(input).length === 0;
}
