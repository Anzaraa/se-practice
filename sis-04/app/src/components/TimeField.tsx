import { Clock } from "lucide-react";

// One labelled time input; replaces three copies of the same markup in App.tsx.
export default function TimeField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-600 flex items-center gap-1 mb-1">
        <Clock className="w-3.5 h-3.5" /> {label}
      </span>
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
      />
    </label>
  );
}
