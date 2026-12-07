import { DAY_END } from "./data";

export interface RawRequest {
  start: string; // "HH:MM"
  durationMinutes: string; // as typed by the student
  now: string; // "HH:MM"
}

export type Validation =
  | { ok: true; start: number; durationMinutes: number; end: number; now: number }
  | { ok: false; reasonCode: "invalid_time" };

/** "HH:MM" -> minutes after 00:00, or NaN when unreadable */
export function parseClock(value: string): number {
  const m = /^(\d{2}):(\d{2})$/.exec(value.trim());
  if (!m) return NaN;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return NaN;
  return h * 60 + min;
}

/** Rule 1 of §3.3: a whole duration above 0 that does not end after 24:00. */
export function validateRequest(raw: RawRequest): Validation {
  const start = parseClock(raw.start);
  const now = parseClock(raw.now);
  const text = raw.durationMinutes.trim();
  const duration = text === "" ? NaN : Number(text);

  if (Number.isNaN(start) || Number.isNaN(now)) return { ok: false, reasonCode: "invalid_time" };
  if (!Number.isInteger(duration) || duration <= 0) return { ok: false, reasonCode: "invalid_time" };
  const end = start + duration;
  if (end > DAY_END) return { ok: false, reasonCode: "invalid_time" };

  return { ok: true, start, durationMinutes: duration, end, now };
}