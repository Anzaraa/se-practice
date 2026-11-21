import { describe, test, expect } from "vitest";
import { checkRoom, explainRoom } from "./booking";
import type { Room } from "./rooms";

// A fixed catalog for these tests only (not the page's ROOMS), README §9.
const CATALOG: Room[] = [
  { id: "X", name: "Room X", capacity: 20, equipment: ["projector"], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: "Z", name: "Room Z", capacity: 30, equipment: ["projector"], blocked: true, bookings: [] },
];

const NOW = 540; // 09:00

describe("explainRoom: the page's feedback (AC6) never contradicts the decision", () => {
  test("AC6 F3: a blocked room gets a reason that names it", () => {
    expect(explainRoom(CATALOG, "Z", { start: 720, end: 780, now: NOW })).toEqual([
      "Room Z is blocked and cannot be booked.",
    ]);
  });

  test("AC6 AC4: 630-690 in room X names the booking 10:00-11:00 it overlaps", () => {
    expect(explainRoom(CATALOG, "X", { start: 630, end: 690, now: NOW })).toEqual([
      "Overlaps the existing booking 10:00-11:00.",
    ]);
  });

  test("AC6 AC1 AC2: no reason exactly when checkRoom says available, for eight requests", () => {
    const requests = [
      { start: 660, end: 720 }, // touches, available
      { start: 720, end: 840 }, // exactly 120, available
      { start: 720, end: 841 }, // 121
      { start: 630, end: 690 }, // overlap
      { start: 540, end: 570 }, // starts at now
      { start: 720, end: 720 }, // zero length
      { start: 750, end: 720 }, // reversed
      { start: 1380, end: 1441 }, // past 24:00
    ];
    for (const r of requests) {
      const request = { ...r, now: NOW };
      const available = checkRoom(CATALOG, "X", request);
      const reasons = explainRoom(CATALOG, "X", request);
      expect(reasons.length === 0).toBe(available);
    }
  });
});
