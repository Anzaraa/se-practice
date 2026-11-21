import { Users } from "lucide-react";

// The filter controls only. Which rooms match is decided by filterRooms in src/filter.
export default function FilterPanel({
  attendees,
  onAttendees,
  options,
  selectedEquipment,
  onToggleEquipment,
}: {
  attendees: string;
  onAttendees: (value: string) => void;
  options: string[];
  selectedEquipment: string[];
  onToggleEquipment: (item: string) => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
      <label className="block">
        <span className="text-sm font-medium text-slate-600 flex items-center gap-1 mb-1">
          <Users className="w-3.5 h-3.5" /> Attendees
        </span>
        <input
          type="number"
          min={1}
          inputMode="numeric"
          value={attendees}
          onChange={(e) => onAttendees(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
        />
      </label>
      <fieldset>
        <legend className="text-sm font-medium text-slate-600 mb-2">
          Required equipment (the room must have all of them)
        </legend>
        <div className="flex flex-wrap gap-2">
          {options.map((item) => {
            const on = selectedEquipment.includes(item);
            return (
              <label
                key={item}
                className={[
                  "cursor-pointer select-none rounded-full border px-3 py-1.5 text-sm transition-colors",
                  on
                    ? "border-sky-500 bg-sky-50 text-sky-800"
                    : "border-slate-300 bg-white text-slate-600 hover:border-sky-300",
                ].join(" ")}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={on}
                  onChange={() => onToggleEquipment(item)}
                />
                {on ? "✓ " : ""}
                {item.replace("-", " ")}
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
