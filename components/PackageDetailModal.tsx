"use client";

import { ExternalLink, Plane, Star, X } from "lucide-react";
import type { HolidayPackage, RankedPackage } from "@/lib/types";
import { formatCurrency, toTitleCase } from "@/lib/utils";

interface PackageDetailModalProps {
  rankedPackage: RankedPackage | null;
  fallbackPackage?: HolidayPackage | null;
  onClose: () => void;
  onAvailability: (packageId: string) => void;
}

function ScoreRow({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs font-black uppercase text-slate-500">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-sky-100">
        <div className="h-full rounded-full bg-gradient-to-r from-lagoon to-coral" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export function PackageDetailModal({
  rankedPackage,
  fallbackPackage,
  onClose,
  onAvailability
}: PackageDetailModalProps) {
  const pkg = rankedPackage?.package ?? fallbackPackage;

  if (!pkg) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-6">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-lg bg-white shadow-glow sm:rounded-lg">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-sky-100 bg-white/95 px-5 py-4 backdrop-blur">
          <div>
            <p className="text-xs font-black uppercase text-lagoon">{pkg.destination}</p>
            <h2 className="hero-title text-2xl font-black text-ink">{pkg.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
            aria-label="Close package details"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-6 p-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-cloud p-4">
                <p className="text-xs font-black uppercase text-slate-400">Price</p>
                <p className="mt-1 text-xl font-black text-ink">{formatCurrency(pkg.pricePerPerson, pkg.currency)} pp</p>
                <p className="text-sm font-bold text-slate-500">{formatCurrency(pkg.totalPrice, pkg.currency)} total</p>
              </div>
              <div className="rounded-lg bg-cloud p-4">
                <p className="text-xs font-black uppercase text-slate-400">Hotel</p>
                <p className="mt-1 text-xl font-black text-ink">{pkg.hotel.stars}-star</p>
                <p className="flex items-center gap-1 text-sm font-bold text-slate-500">
                  <Star className="h-4 w-4 fill-sun text-sun" aria-hidden="true" />
                  {pkg.hotel.rating.toFixed(1)} guest rating
                </p>
              </div>
              <div className="rounded-lg bg-cloud p-4">
                <p className="text-xs font-black uppercase text-slate-400">Flight</p>
                <p className="mt-1 text-xl font-black text-ink">{pkg.flight.stops === 0 ? "Direct" : `${pkg.flight.stops} stop`}</p>
                <p className="text-sm font-bold text-slate-500">{pkg.flight.durationHours.toFixed(1)} hours</p>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-sky-100 p-4">
              <h3 className="text-base font-black text-ink">Why this fits you</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {rankedPackage?.whyRecommended ?? "Saved from a previous shortlist. Run the planner again to refresh its score."}
              </p>
              <h3 className="mt-5 text-base font-black text-ink">The honest tradeoff</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {rankedPackage?.tradeoff ?? pkg.cons[0] ?? "This is a mock package, so availability still needs a real supplier check."}
              </p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="text-base font-black text-ink">Pros</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                  {pkg.pros.map((pro) => (
                    <li key={pro}>+ {pro}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-base font-black text-ink">Cons</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                  {pkg.cons.map((con) => (
                    <li key={con}>- {con}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="rounded-lg bg-cloud p-4">
            {rankedPackage ? (
              <>
                <div className="rounded-lg bg-white p-4 text-center shadow-sm">
                  <p className="text-xs font-black uppercase text-slate-400">Match score</p>
                  <p className="mt-1 text-5xl font-black text-lagoon">{rankedPackage.matchScore}</p>
                </div>
                <div className="mt-5 grid gap-3">
                  {Object.entries(rankedPackage.scoreBreakdown).map(([label, value]) => (
                    <ScoreRow key={label} label={toTitleCase(label)} value={value} />
                  ))}
                </div>
              </>
            ) : (
              <p className="text-sm leading-6 text-slate-600">Saved package details are available, but scores refresh from current preferences.</p>
            )}

            <div className="mt-6 rounded-lg bg-white p-4 shadow-sm">
              <h3 className="text-base font-black text-ink">{pkg.hotel.name}</h3>
              <p className="mt-1 text-sm font-semibold text-slate-500">{pkg.hotel.area}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {toTitleCase(pkg.hotel.board)} with {pkg.hotel.amenities.slice(0, 4).map(toTitleCase).join(", ")}.
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-slate-600">
                <Plane className="h-4 w-4 text-coral" aria-hidden="true" />
                {pkg.flight.airline} {pkg.flight.outboundTime} out, {pkg.flight.returnTime} back
              </p>
            </div>

            <button
              type="button"
              onClick={() => onAvailability(pkg.id)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-coral px-5 py-3 text-sm font-black text-white shadow-lg shadow-coral/25 transition hover:bg-[#ed574d]"
            >
              Check availability
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="mt-2 text-center text-xs font-semibold text-slate-500">Placeholder CTA for future supplier integration.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
