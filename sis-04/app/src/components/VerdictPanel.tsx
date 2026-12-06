import { CheckCircle2, XCircle } from "lucide-react";

export type Verdict = { available: boolean; reasons: string[] };

// Shows the decision from checkRoom and the wording from explainRoom; decides nothing.
export default function VerdictPanel({
  verdict,
  roomName,
}: {
  verdict: Verdict | null;
  roomName: string | null;
}) {
  if (!verdict || !roomName) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center text-slate-500" aria-live="polite">
        Select a room from the list to check availability.
      </div>
    );
  }

  if (verdict.available) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5" aria-live="polite">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
          <div>
            <p className="font-semibold text-emerald-800">Available</p>
            <p className="text-sm text-emerald-700">{roomName} is free for the selected interval.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50 p-5" aria-live="polite">
      <div className="flex items-start gap-3">
        <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
        <div className="w-full">
          <p className="font-semibold text-rose-800">Unavailable</p>
          <p className="text-sm text-rose-700">{roomName}</p>
          <ul className="mt-2 space-y-1">
            {verdict.reasons.map((r, i) => (
              <li key={i} className="text-sm text-rose-700 flex gap-1.5">
                <span className="text-rose-400">•</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
