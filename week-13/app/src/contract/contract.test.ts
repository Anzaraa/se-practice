import { describe, expect, it } from "vitest";
import { CONTRACT_BOOKINGS } from "./data";
import { checkRequest } from "./decide";

const SNAPSHOT = JSON.stringify(CONTRACT_BOOKINGS);
const run = (start: string, durationMinutes: string, roomBlocked = false) =>
  checkRequest({ start, durationMinutes, now: "09:00", roomBlocked, bookings: CONTRACT_BOOKINGS });

describe("Week 12 contract: T1-T8", () => {
  it("T1 11:30, 60 -> available", () => {
    const r = run("11:30", "60");
    expect(r.isAvailable).toBe(true);
    expect(r.reasonCode).toBe("available");
  });
  it("T2 10:30, 60 -> overlap with B1", () => {
    const r = run("10:30", "60");
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe("overlap");
    expect(r.message).toContain("10:00-11:00");
  });
  it("T3 11:30, 60, blocked -> room_blocked", () => {
    expect(run("11:30", "60", true).reasonCode).toBe("room_blocked");
  });
  it("T4 11:30, 0 -> invalid_time", () => {
    expect(run("11:30", "0").reasonCode).toBe("invalid_time");
  });
  it("T5 11:30, 121 -> too_long", () => {
    expect(run("11:30", "121").reasonCode).toBe("too_long");
  });
  it("T6 08:00, 30 -> past_time", () => {
    expect(run("08:00", "30").reasonCode).toBe("past_time");
  });
  it("T7 13:00, 60 touches B2 -> available", () => {
    const r = run("13:00", "60");
    expect(r.isAvailable).toBe(true);
    expect(r.reasonCode).toBe("available");
  });
  it("T8 bookings unchanged after T1-T7", () => {
    run("11:30", "60");
    run("10:30", "60");
    run("11:30", "60", true);
    run("11:30", "0");
    run("11:30", "121");
    run("08:00", "30");
    run("13:00", "60");
    expect(JSON.stringify(CONTRACT_BOOKINGS)).toBe(SNAPSHOT);
    expect(CONTRACT_BOOKINGS.map((b) => b.id)).toEqual(["B1", "B2"]);
    expect(Object.isFrozen(CONTRACT_BOOKINGS)).toBe(true);
  });
});

describe("Week 12 contract: order and edges", () => {
  it("past_time is checked before too_long (08:00, 121)", () => {
    expect(run("08:00", "121").reasonCode).toBe("past_time");
  });
  it("room_blocked is checked before overlap (10:30, 60, blocked)", () => {
    expect(run("10:30", "60", true).reasonCode).toBe("room_blocked");
  });
  it("start equal to now is past_time", () => {
    expect(run("09:00", "30").reasonCode).toBe("past_time");
  });
  it("starting when B1 ends is available (11:00, 30)", () => {
    expect(run("11:00", "30").reasonCode).toBe("available");
  });
  it("ending exactly at 24:00 is allowed, after 24:00 is invalid_time", () => {
    expect(run("23:00", "60").reasonCode).toBe("available");
    expect(run("23:30", "60").reasonCode).toBe("invalid_time");
  });
  it.each(["abc", "-5", "1.5", "", "<img src=x onerror=alert(1)>"])(
    "hostile or bad duration %j -> invalid_time",
    (d) => {
      expect(run("11:30", d).reasonCode).toBe("invalid_time");
    }
  );
});
describe("Week 13: the 121-minute message (#20)", () => {
  it("C3: 121 minutes is too_long and says the limit", () => {
    const r = run("11:30", "121");
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe("too_long");
    expect(r.message).toBe(
      "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking."
    );
  });
  it("C2: 120 minutes is still available", () => {
    const r = run("11:30", "120");
    expect(r.isAvailable).toBe(true);
    expect(r.reasonCode).toBe("available");
  });
});

describe("Week 13: the message uses the entered duration (#20)", () => {
  it("C3b: 150 minutes is too_long and names 150, not a fixed 121", () => {
    const r = run("11:30", "150");
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe("too_long");
    expect(r.message).toBe(
      "150 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking."
    );
  });
});
