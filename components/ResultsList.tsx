"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, SlidersHorizontal } from "lucide-react";
import { PackageCard } from "@/components/PackageCard";
import { PackageDetailModal } from "@/components/PackageDetailModal";
import { PreferenceSummary } from "@/components/PreferenceSummary";
import { SavedPackages } from "@/components/SavedPackages";
import { SiteNav } from "@/components/SiteNav";
import { trackAvailabilityClicked, trackPackageSaved, trackPackageViewed } from "@/lib/analytics";
import { getSavedPackages, isPackageSaved, removeSavedPackage, savePackage } from "@/lib/storage";
import type { HolidayPackage, RankedPackage, UserTripPreferences } from "@/lib/types";

interface ResultsListProps {
  packages: RankedPackage[];
  preferences: UserTripPreferences;
  onEditPreferences: () => void;
}

export function ResultsList({ packages, preferences, onEditPreferences }: ResultsListProps) {
  const [savedPackages, setSavedPackagesState] = useState<HolidayPackage[]>([]);
  const [selectedRankedPackage, setSelectedRankedPackage] = useState<RankedPackage | null>(null);
  const [selectedSavedPackage, setSelectedSavedPackage] = useState<HolidayPackage | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setSavedPackagesState(getSavedPackages());
  }, []);

  const savedIds = useMemo(() => new Set(savedPackages.map((pkg) => pkg.id)), [savedPackages]);

  function showNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  }

  function handleSave(rankedPackage: RankedPackage) {
    const pkg = rankedPackage.package;
    if (isPackageSaved(pkg.id, savedPackages)) {
      setSavedPackagesState(removeSavedPackage(pkg.id));
      showNotice("Removed from saved packages.");
      return;
    }

    setSavedPackagesState(savePackage(pkg));
    trackPackageSaved(pkg.id);
    showNotice("Saved. It will stay here on this device.");
  }

  function handleRemove(packageId: string) {
    setSavedPackagesState(removeSavedPackage(packageId));
    showNotice("Removed from saved packages.");
  }

  function handleViewRanked(rankedPackage: RankedPackage) {
    setSelectedSavedPackage(null);
    setSelectedRankedPackage(rankedPackage);
    trackPackageViewed(rankedPackage.package.id);
  }

  function handleViewSaved(pkg: HolidayPackage) {
    const ranked = packages.find((item) => item.package.id === pkg.id) ?? null;
    setSelectedRankedPackage(ranked);
    setSelectedSavedPackage(pkg);
    trackPackageViewed(pkg.id);
  }

  function handleAvailability(packageId: string) {
    trackAvailabilityClicked(packageId);
    showNotice("Availability is a placeholder in this MVP. Supplier checks come next.");
  }

  return (
    <main className="min-h-screen bg-cloud">
      <SiteNav compact />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase text-lagoon">Here are your best matches</p>
            <h1 className="hero-title mt-2 text-4xl font-black text-ink sm:text-6xl">Ranked holiday packages</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Mock prices and packages for MVP planning. These are not live offers or bookable reservations.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white px-3 py-2 text-xs font-black text-ink shadow-sm">
                Showing top {packages.length}
              </span>
              <span className="rounded-full bg-mint px-3 py-2 text-xs font-black text-ink shadow-sm">
                Sorted by match score
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onEditPreferences}
            className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-sky-100 bg-white px-4 text-sm font-black text-ink shadow-sm transition hover:border-lagoon hover:text-lagoon"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Edit preferences
          </button>
        </header>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_320px]">
          <div className="grid gap-5">
            <PreferenceSummary preferences={preferences} />
            {packages.length === 0 ? (
              <div className="rounded-lg border border-sky-100 bg-white p-8 text-center shadow-glow">
                <h2 className="text-2xl font-black text-ink">No matches yet</h2>
                <p className="mt-2 text-slate-600">Try a broader destination or choose Not sure on a few preferences.</p>
              </div>
            ) : (
              packages.map((rankedPackage) => (
                <PackageCard
                  key={rankedPackage.package.id}
                  rankedPackage={rankedPackage}
                  saved={savedIds.has(rankedPackage.package.id)}
                  onSave={handleSave}
                  onViewDetails={handleViewRanked}
                  onAvailability={handleAvailability}
                />
              ))
            )}
          </div>

          <aside className="lg:sticky lg:top-6 lg:self-start">
            <SavedPackages packages={savedPackages} onRemove={handleRemove} onView={handleViewSaved} />
          </aside>
        </div>
      </div>

      <PackageDetailModal
        rankedPackage={selectedRankedPackage}
        fallbackPackage={selectedSavedPackage}
        onClose={() => {
          setSelectedRankedPackage(null);
          setSelectedSavedPackage(null);
        }}
        onAvailability={handleAvailability}
      />

      {notice ? (
        <div className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-lg bg-ink px-4 py-3 text-sm font-black text-white shadow-glow">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
          {notice}
        </div>
      ) : null}
    </main>
  );
}
