import { CheckCircle2, XCircle } from "lucide-react";
import type { Room } from "../rooms";
import { fmt } from "../time";

// The chosen room's own bookings (F5), read from the room itself.
export default function RoomSchedule({ room }: { room: Room | null }) {
  if (!room) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        Select a room to view its bookings.
      </div>
    );
  }
  if (room.blocked) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
        <XCircle className="w-8 h-8 text-rose-500 mx-auto mb-2" />
        <p className="text-rose-700 font-medium">This room is blocked and cannot be booked.</p>
      </div>
    );
  }
  if (room.bookings.length === 0) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
        <p className="text-emerald-700 font-medium">No existing bookings for this room.</p>
      </div>
    );
  }
  const sorted = [...room.bookings].sort((a, b) => a.start - b.start); // a copy: ROOMS is never changed
  return (
    <ul className="space-y-2">
      {sorted.map((b) => (
        <li
          key={`${b.start}-${b.end}`}
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-1.5 h-8 rounded-full bg-sky-500 shrink-0" />
            <p className="font-medium text-slate-800">
              {fmt(b.start)} – {fmt(b.end)}
            </p>
          </div>
          <span className="text-xs text-slate-500 whitespace-nowrap pl-2">{b.end - b.start} min</span>
        </li>
      ))}
    </ul>
  );
}
