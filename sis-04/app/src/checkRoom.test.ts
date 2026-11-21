import { describe, test, expect } from "vitest";
import { checkRoom } from "./booking";
import { filterRooms } from "./filter";
import type { Room } from "./rooms";

// A fixed catalog for these tests only (not the page's ROOMS), README §9.
const CATALOG: Room[] = [
  { id: "X", name: "Room X", capacity: 20, equipment: ["projector"], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: "Y", name: "Room Y", capacity: 25, equipment: ["projector", "whiteboard"], blocked: false, bookings: [] },
  { id: "Z", name: "Room Z", capacity: 30, equipment: ["projector"], blocked: true, bookings: [] },
  { id: "W", name: "Room W", capacity: 10, equipment: ["whiteboard"], blocked: false, bookings: [] },
];

const NOW = 540; // 09:00

describe("checkRoom: F3, F5, B1-B4, AC5, INT", () => {
  test("F3 AC3: blocked room Z with no bookings is never available (630-690)", () => {
    expect(checkRoom(CATALOG, "Z", { start: 630, end: 690, now: NOW })).toBe(false);
  });

  test("F5: same times 630-690, room X (booked 600-660) is unavailable but room Y (no bookings) is available", () => {
    expect(checkRoom(CATALOG, "X", { start: 630, end: 690, now: NOW })).toBe(false);
    expect(checkRoom(CATALOG, "Y", { start: 630, end: 690, now: NOW })).toBe(true);
  });

  test("B1 AC2: exactly 120 minutes (720-840) in room Y is available", () => {
    expect(checkRoom(CATALOG, "Y", { start: 720, end: 840, now: NOW })).toBe(true);
  });

  test("B2 AC2: 121 minutes (720-841) in room Y is rejected", () => {
    expect(checkRoom(CATALOG, "Y", { start: 720, end: 841, now: NOW })).toBe(false);
  });

  test("B3 AC4: 660-720 only touches room X's booking 600-660 and is available", () => {
    expect(checkRoom(CATALOG, "X", { start: 660, end: 720, now: NOW })).toBe(true);
  });

  test("B4 AC4: 650-670 overlaps room X's booking 600-660 and is rejected", () => {
    expect(checkRoom(CATALOG, "X", { start: 650, end: 670, now: NOW })).toBe(false);
  });

  test("F5: an unknown room id is not available", () => {
    expect(checkRoom(CATALOG, "NOPE", { start: 720, end: 780, now: NOW })).toBe(false);
  });

  test("AC5: checkRoom does not change the catalog or any room's bookings", () => {
    const before = JSON.stringify(CATALOG);
    checkRoom(CATALOG, "X", { start: 660, end: 720, now: NOW });
    checkRoom(CATALOG, "X", { start: 630, end: 690, now: NOW });
    expect(JSON.stringify(CATALOG)).toBe(before);
  });

  test("INT F1 F2 F3: filterRooms (15 people, projector) then checkRoom 630-690 on each result", () => {
    const visible = filterRooms(CATALOG, { attendees: 15, equipment: ["projector"] });
    const results = visible.map((r) => [r.id, checkRoom(CATALOG, r.id, { start: 630, end: 690, now: NOW })]);
    expect(results).toEqual([["X", false], ["Y", true], ["Z", false]]);
  });
});