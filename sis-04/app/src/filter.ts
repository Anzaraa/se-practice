import type { Room } from "./rooms";

// F1: capacity >= attendees. F2: the room has ALL selected equipment (every, not some).
// Blocked rooms are not removed here: F3 is decided by checkRoom, not by the filter.
export function filterRooms(
  rooms: Room[],
  criteria: { attendees: number; equipment: string[] }
): Room[] {
  return rooms.filter(
    (room) =>
      room.capacity >= criteria.attendees &&
      criteria.equipment.every((item) => room.equipment.includes(item))
  );
}