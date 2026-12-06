// src/rooms.ts — data only: the fictional room catalog.
// Times are minutes after midnight (600 = 10:00).

export type Room = {
  id: string;
  name: string;
  capacity: number;
  equipment: string[];
  blocked: boolean;
  bookings: { start: number; end: number }[];
};

export const ROOMS: Room[] = [
  {
    id: "R1", name: "Allen Hall 101", capacity: 40,
    equipment: ["projector", "whiteboard"], blocked: false,
    bookings: [{ start: 540, end: 630 }, { start: 840, end: 900 }],
  },
  {
    id: "R2", name: "Allen Hall 102", capacity: 30,
    equipment: ["projector", "whiteboard", "video-conference"], blocked: true,
    bookings: [],
  },
  {
    id: "R3", name: "Bexar Lab 220", capacity: 25,
    equipment: ["projector", "computers"], blocked: false,
    bookings: [{ start: 660, end: 720 }, { start: 960, end: 1020 }],
  },
  {
    id: "R4", name: "Bexar Lab 310", capacity: 50,
    equipment: ["projector", "whiteboard", "video-conference"], blocked: false,
    bookings: [{ start: 570, end: 660 }, { start: 780, end: 870 }],
  },
  {
    id: "R5", name: "Cass Library Annex", capacity: 12,
    equipment: ["whiteboard"], blocked: false,
    bookings: [{ start: 900, end: 960 }],
  },
  {
    id: "R6", name: "Cass Library Quiet Room", capacity: 8,
    equipment: [], blocked: true,
    bookings: [],
  },
  {
    id: "R7", name: "Drew Hall 105", capacity: 20,
    equipment: ["projector", "video-conference"], blocked: false,
    bookings: [{ start: 600, end: 660 }],
  },
];