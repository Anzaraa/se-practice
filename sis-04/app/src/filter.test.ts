import { describe, test, expect } from "vitest";
import { filterRooms } from "./filter";
import type { Room } from "./rooms";

// A fixed catalog for these tests only (not the page's ROOMS), README §9.
const CATALOG: Room[] = [
  { id: "A", name: "Room A", capacity: 10, equipment: ["projector"], blocked: false, bookings: [] },
  { id: "B", name: "Room B", capacity: 20, equipment: ["projector", "whiteboard"], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: "C", name: "Room C", capacity: 30, equipment: ["whiteboard"], blocked: true, bookings: [] },
  { id: "D", name: "Room D", capacity: 8, equipment: ["projector", "whiteboard", "video-conference"], blocked: false, bookings: [] },
];

const ids = (rooms: Room[]) => rooms.map((r) => r.id);

describe("filterRooms: F1, F2, F4, B5, B6", () => {
  test("F1: 15 attendees keeps only rooms with capacity >= 15 (B, C)", () => {
    expect(ids(filterRooms(CATALOG, { attendees: 15, equipment: [] }))).toEqual(["B", "C"]);
  });

  test("B5 F1: capacity exactly equal to attendees (20 = 20) keeps room B", () => {
    expect(ids(filterRooms(CATALOG, { attendees: 20, equipment: [] }))).toContain("B");
  });

  test("B6 F1: capacity one below attendees (20 < 21) excludes room B", () => {
    expect(ids(filterRooms(CATALOG, { attendees: 21, equipment: [] }))).not.toContain("B");
  });

  test("F2: projector + whiteboard needs ALL items, so A (projector only) and C (whiteboard only) are out", () => {
    expect(ids(filterRooms(CATALOG, { attendees: 1, equipment: ["projector", "whiteboard"] }))).toEqual(["B", "D"]);
  });

  test("F2: no equipment selected keeps every room that fits the capacity", () => {
    expect(ids(filterRooms(CATALOG, { attendees: 1, equipment: [] }))).toEqual(["A", "B", "C", "D"]);
  });

  test("F4: 31 attendees matches no room and returns an empty list", () => {
    expect(filterRooms(CATALOG, { attendees: 31, equipment: [] })).toEqual([]);
  });

  test("F4 F2: video-conference for 10 attendees matches no room (D has it but only 8 seats)", () => {
    expect(filterRooms(CATALOG, { attendees: 10, equipment: ["video-conference"] })).toEqual([]);
  });
});