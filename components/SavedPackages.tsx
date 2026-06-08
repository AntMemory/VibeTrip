"use client";

import { Bookmark, X } from "lucide-react";
import type { HolidayPackage } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface SavedPackagesProps {
  packages: HolidayPackage[];
  onRemove: (packageId: string) => void;
  onView: (pkg: HolidayPackage) => void;
}

export function SavedPackages({ packages, onRemove, onView }: SavedPackagesProps) {
  return (
    <section className="rounded-lg border border-sky-100 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Bookmark className="h-5 w-5 text-coral" aria-hidden="true" />
          <h2 className="text-lg font-black text-ink">Saved</h2>
        </div>
        <span className="rounded-full bg-mint px-3 py-1 text-xs font-black text-ink">{packages.length}</span>
      </div>

      {packages.length === 0 ? (
        <div className="mt-3 rounded-lg bg-cloud p-4">
          <p className="text-sm font-bold leading-6 text-slate-600">
            Save a package to keep it handy while you compare. Saved picks stay in this browser for the MVP.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-3">
          {packages.map((pkg) => (
            <div key={pkg.id} className="grid grid-cols-[1fr_auto] gap-3 rounded-lg bg-cloud p-3">
              <button type="button" onClick={() => onView(pkg)} className="text-left">
                <p className="text-sm font-black text-ink">{pkg.title}</p>
                <p className="mt-1 text-xs font-bold text-slate-500">
                  {pkg.destination} - {formatCurrency(pkg.pricePerPerson, pkg.currency)} pp
                </p>
              </button>
              <button
                type="button"
                onClick={() => onRemove(pkg.id)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-500 transition hover:text-coral"
                aria-label={`Remove ${pkg.title}`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
