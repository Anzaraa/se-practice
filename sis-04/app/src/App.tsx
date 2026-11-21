import { useState } from "react";
import { Calendar, Info, SearchX } from "lucide-react";
import { ROOMS } from "./rooms";
import { filterRooms } from "./filter";
import { checkRoom, explainRoom } from "./booking";
import { parseTime } from "./time";
import FilterPanel from "./components/FilterPanel";
import RoomCard from "./components/RoomCard";
import RoomSchedule from "./components/RoomSchedule";
import TimeField from "./components/TimeField";
import VerdictPanel, { type Verdict } from "./components/VerdictPanel";

// Every equipment item that appears in the catalog, for the filter checkboxes.
const EQUIPMENT_OPTIONS = Array.from(new Set(ROOMS.flatMap((r) => r.equipment))).sort();

export default function App() {
  const [attendees, setAttendees] = useState("1");
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);
  const [roomId, setRoomId] = useState("");
  const [nowStr, setNowStr] = useState("09:00"); // a fixed current time, as the scenario asks
  const [startStr, setStartStr] = useState("10:00");
  const [endStr, setEndStr] = useState("11:00");

  const visibleRooms = filterRooms(ROOMS, {
    attendees: Number(attendees) || 0,
    equipment: selectedEquipment,
  });
  // F5: the result is worked out on every render from the selected id, so a new room
  // (or a room that the filter has just hidden) never keeps an old result.
  const selectedRoom = visibleRooms.find((r) => r.id === roomId) ?? null;
  const request = { start: parseTime(startStr), end: parseTime(endStr), now: parseTime(nowStr) };
  const verdict: Verdict | null = selectedRoom
    ? {
        available: checkRoom(ROOMS, selectedRoom.id, request),
        reasons: explainRoom(ROOMS, selectedRoom.id, request),
      }
    : null;

  const toggleEquipment = (item: string) =>
    setSelectedEquipment((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));

  const clearFilters = () => {
    setAttendees("1");
    setSelectedEquipment([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
              Smart Campus Room Availability
            </h1>
            <p className="text-sm text-slate-500">Filter the rooms, pick one, then check a time</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid lg:grid-cols-2 gap-6">
          <section className="space-y-5">
            <div>
              <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">1. What you need</h2>
              <FilterPanel
                attendees={attendees}
                onAttendees={setAttendees}
                options={EQUIPMENT_OPTIONS}
                selectedEquipment={selectedEquipment}
                onToggleEquipment={toggleEquipment}
              />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">
                2. Select a room ({visibleRooms.length} of {ROOMS.length} match)
              </h2>
              {visibleRooms.length === 0 ? (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center" aria-live="polite">
                  <SearchX className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                  <p className="font-medium text-amber-800">No rooms match these requirements.</p>
                  <p className="text-sm text-amber-700 mt-1">
                    No room seats {Number(attendees) || 0} people
                    {selectedEquipment.length ? ` with ${selectedEquipment.join(" + ")}` : ""}. Try fewer
                    attendees or less equipment.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-3 rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3">
                  {visibleRooms.map((room) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      selected={room.id === roomId}
                      onSelect={() => setRoomId(room.id)}
                    />
                  ))}
                </div>
              )}
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">3. Enter time interval</h2>
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
                <TimeField label="Current time" value={nowStr} onChange={setNowStr} />
                <div className="grid grid-cols-2 gap-4">
                  <TimeField label="Start" value={startStr} onChange={setStartStr} />
                  <TimeField label="End" value={endStr} onChange={setEndStr} />
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-500 bg-slate-50 rounded-lg p-3">
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
                  <p>
                    Max booking length is 120 minutes. Start must be after the current time. Touching
                    endpoints (one booking ends 10:00, next starts 10:00) are allowed.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">4. Result</h2>
              {roomId && !selectedRoom ? (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-800 text-sm" aria-live="polite">
                  The room you selected no longer matches the filter. Select one of the rooms shown.
                </div>
              ) : (
                <VerdictPanel verdict={verdict} roomName={selectedRoom?.name ?? null} />
              )}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">
              {selectedRoom ? `${selectedRoom.name} — today's schedule` : "Room schedule"}
            </h2>
            <RoomSchedule room={selectedRoom} />
          </section>
        </div>
      </main>

      <footer className="max-w-5xl mx-auto px-4 sm:px-6 py-6 text-center text-xs text-slate-500">
        Fictional sample data for demonstration only.
      </footer>
    </div>
  );
}
