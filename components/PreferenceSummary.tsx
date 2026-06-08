import type { UserTripPreferences } from "@/lib/types";
import { formatCurrency, toTitleCase } from "@/lib/utils";

interface PreferenceSummaryProps {
  preferences: UserTripPreferences;
}

function summarize(values: string[]) {
  if (!values.length) return "Open";
  if (values.includes("not-sure")) return "Not sure";
  return values.map(toTitleCase).join(", ");
}

export function PreferenceSummary({ preferences }: PreferenceSummaryProps) {
  const items = [
    ["Destination", preferences.destination || "Open"],
    ["From", preferences.departureAirport || "Open"],
    ["Trip length", `${preferences.nights} nights for ${preferences.travellers}`],
    ["Budget", preferences.maxBudgetPerPerson ? `${formatCurrency(preferences.maxBudgetPerPerson)} pp max` : toTitleCase(preferences.budgetTier)],
    ["Vibe", summarize(preferences.vibes)],
    ["Atmosphere", summarize(preferences.atmospheres)],
    ["Priority", toTitleCase(preferences.priority)]
  ];

  return (
    <div className="rounded-lg border border-sky-100 bg-white p-4 shadow-sm">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([label, value]) => (
          <div key={label} className="rounded-lg bg-cloud p-3">
            <p className="text-xs font-black uppercase text-slate-400">{label}</p>
            <p className="mt-1 text-sm font-black text-ink">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
