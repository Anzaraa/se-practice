import { useMemo, useState } from "react";
import { CONTRACT_BOOKINGS, ROOM_NAME } from "./contract/data";
import { checkRequest, fmtClock } from "./contract/decide";

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400";

export default function ContractChecker() {
  const [now, setNow] = useState("09:00");
  const [start, setStart] = useState("11:30");
  const [duration, setDuration] = useState("60");
  const [roomBlocked, setRoomBlocked] = useState(false);

  const result = useMemo(
    () =>
      checkRequest({ start, durationMinutes: duration, now, roomBlocked, bookings: CONTRACT_BOOKINGS }),
    [start, duration, now, roomBlocked]
  );

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:py-10">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <header>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">Smart Campus — {ROOM_NAME}</h1>
          <p className="text-sm text-slate-500">
            Enter a start time and a duration. Fictional data only.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4">
            <label className="block text-sm font-medium text-slate-600">
              Current time (now)
              <input type="time" value={now} onChange={(e) => setNow(e.target.value)} className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-slate-600">
              Start
              <input type="time" value={start} onChange={(e) => setStart(e.target.value)} className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-slate-600">
              Duration (minutes)
              <input
                type="text"
                inputMode="numeric"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <input type="checkbox" checked={roomBlocked} onChange={(e) => setRoomBlocked(e.target.checked)} />
              Room blocked
            </label>
          </section>

          <section className="space-y-4">
            <div
              aria-live="polite"
              className={[
                "rounded-xl border p-4",
                result.isAvailable ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50",
              ].join(" ")}
            >
              <p className={["text-lg font-semibold", result.isAvailable ? "text-emerald-800" : "text-rose-800"].join(" ")}>
                {result.isAvailable ? "Available" : "Unavailable"}
              </p>
              <dl className="mt-2 space-y-1 text-sm text-slate-700">
                <div>
                  <dt className="inline font-medium">isAvailable: </dt>
                  <dd className="inline">{String(result.isAvailable)}</dd>
                </div>
                <div>
                  <dt className="inline font-medium">reasonCode: </dt>
                  <dd className="inline"><code>{result.reasonCode}</code></dd>
                </div>
                <div>
                  <dt className="inline font-medium">message: </dt>
                  <dd className="inline">{result.message}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
                Existing bookings (read only)
              </h2>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                {CONTRACT_BOOKINGS.map((b) => (
                  <li key={b.id}>
                    {b.id} · {fmtClock(b.start)}–{fmtClock(b.end)}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}