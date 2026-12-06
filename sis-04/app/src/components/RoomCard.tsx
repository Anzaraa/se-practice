import type { Room } from "../rooms";

// Shows one room; selecting it is the page's job, availability is checkRoom's.
export default function RoomCard({
  room,
  selected,
  onSelect,
}: {
  room: Room;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={[
        "rounded-xl border p-4 text-left transition-all duration-200 w-full",
        selected
          ? "border-sky-500 bg-sky-50 ring-2 ring-sky-400 shadow-sm"
          : room.blocked
            ? "border-slate-200 bg-slate-50 opacity-80 hover:border-rose-300"
            : "border-slate-200 bg-white hover:border-sky-300 hover:shadow-sm",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-semibold text-slate-800 min-w-0 truncate">{room.name}</p>
        <span
          className={[
            "text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap",
            room.blocked ? "text-rose-700 bg-rose-100" : "text-slate-600 bg-slate-100",
          ].join(" ")}
        >
          {room.blocked ? "Blocked" : `${room.capacity} seats`}
        </span>
      </div>
      <p className="text-sm text-slate-500 mt-1">
        {room.blocked ? `${room.capacity} seats · ` : ""}
        {room.equipment.length ? room.equipment.join(", ").replace(/-/g, " ") : "no equipment"}
      </p>
    </button>
  );
}
