import { MAX_DURATION, ROOM_NAME, type ContractBooking, type ReasonCode } from "./data";
import { validateRequest, type RawRequest } from "./validate";

export interface CheckInput extends RawRequest {
  roomBlocked: boolean;
  bookings: readonly ContractBooking[];
}

export interface CheckResult {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}

/** minutes after 00:00 -> "HH:MM" */
export function fmtClock(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Rules 2-6 of §3.3, in this order. Pure: reads the bookings, never writes them. */
export function decide(
  start: number,
  end: number,
  durationMinutes: number,
  now: number,
  roomBlocked: boolean,
  bookings: readonly ContractBooking[]
): { reasonCode: Exclude<ReasonCode, "invalid_time">; booking?: ContractBooking } {
  if (start <= now) return { reasonCode: "past_time" };
  if (durationMinutes > MAX_DURATION) return { reasonCode: "too_long" };
  if (roomBlocked) return { reasonCode: "room_blocked" };
  const hit = bookings.find((b) => start < b.end && end > b.start); // touching is not overlap
  if (hit) return { reasonCode: "overlap", booking: hit };
  return { reasonCode: "available" };
}

/** The whole contract: validation first, then the rules, then the message. */
export function checkRequest(input: CheckInput): CheckResult {
  const v = validateRequest(input);
  if (!v.ok) {
    return {
      isAvailable: false,
      reasonCode: "invalid_time",
      message: "Enter a whole duration of at least 1 minute that ends by 24:00, and valid start and current times.",
    };
  }

  const d = decide(v.start, v.end, v.durationMinutes, v.now, input.roomBlocked, input.bookings);
  const messages: Record<Exclude<ReasonCode, "invalid_time">, string> = {
    past_time: `Choose a start time later than now (${fmtClock(v.now)}).`,
    too_long: `${v.durationMinutes} minutes is too long: a booking can last at most ${MAX_DURATION} minutes. Choose ${MAX_DURATION} minutes or less, or split the booking.`,
    room_blocked: `${ROOM_NAME} is blocked.`,
    overlap: d.booking
      ? `Overlaps the booking ${fmtClock(d.booking.start)}-${fmtClock(d.booking.end)}.`
      : "Overlaps an existing booking.",
    available: `${ROOM_NAME} is available ${fmtClock(v.start)}-${fmtClock(v.end)}.`,
  };

  return {
    isAvailable: d.reasonCode === "available",
    reasonCode: d.reasonCode,
    message: messages[d.reasonCode],
  };
}