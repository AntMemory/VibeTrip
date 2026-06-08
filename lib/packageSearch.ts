import { mockPackageAdapter } from "@/lib/mockPackages";
import { rankPackages } from "@/lib/scoring";
import type { HolidayPackage, PackageSearchAdapter, RankedPackage, UserTripPreferences } from "@/lib/types";
import { normalizeTag } from "@/lib/utils";

export interface PackageSearchMeta {
  count: number;
  mockData: boolean;
  liveBookable: boolean;
  destinationMatched: boolean;
  supplier: string;
}

export interface PackageSearchResult {
  packages: RankedPackage[];
  meta: PackageSearchMeta;
}

export interface PackageSearchOptions {
  adapter?: PackageSearchAdapter;
  limit?: number;
  supplierName?: string;
}

const similarDestinations: Record<string, string[]> = {
  barcelona: ["Mallorca", "Ibiza", "Lisbon"],
  ibiza: ["Mallorca", "Crete", "Barcelona"],
  mallorca: ["Ibiza", "Crete", "Barcelona"],
  lisbon: ["Barcelona", "Paris", "Amsterdam"],
  antalya: ["Crete", "Dubai", "Mallorca"],
  crete: ["Mallorca", "Antalya", "Bali"],
  dubai: ["Antalya", "Bali", "Paris"],
  bali: ["Crete", "Dubai", "Ibiza"],
  amsterdam: ["Paris", "Lisbon", "Barcelona"],
  paris: ["Amsterdam", "Barcelona", "Lisbon"]
};

export function personalizePackage(pkg: HolidayPackage, preferences: UserTripPreferences): HolidayPackage {
  return {
    ...pkg,
    totalPrice: pkg.pricePerPerson * preferences.travellers,
    flight: {
      ...pkg.flight,
      departureAirport: preferences.departureAirport.trim().toUpperCase()
    }
  };
}

export function selectPackageCandidates(packages: HolidayPackage[], destination: string) {
  const normalizedDestination = normalizeTag(destination);
  const exactMatches = packages.filter((pkg) => normalizeTag(pkg.destination) === normalizedDestination);

  if (exactMatches.length > 0) {
    return { packages: exactMatches, destinationPenalty: 0, destinationMatched: true };
  }

  const similar = similarDestinations[normalizedDestination] ?? [];
  const similarMatches = packages.filter((pkg) => similar.some((name) => normalizeTag(name) === normalizeTag(pkg.destination)));

  if (similarMatches.length > 0) {
    return { packages: similarMatches, destinationPenalty: 8, destinationMatched: false };
  }

  return { packages, destinationPenalty: 14, destinationMatched: false };
}

export async function searchRankedPackages(
  preferences: UserTripPreferences,
  options: PackageSearchOptions = {}
): Promise<PackageSearchResult> {
  const adapter = options.adapter ?? mockPackageAdapter;
  const limit = options.limit ?? 10;
  const supplierName = options.supplierName ?? "mock";
  const allPackages = await adapter.search(preferences);
  const { packages, destinationPenalty, destinationMatched } = selectPackageCandidates(allPackages, preferences.destination);
  const personalizedPackages = packages.map((pkg) => personalizePackage(pkg, preferences));
  const rankedPackages = rankPackages(personalizedPackages, preferences, { destinationPenalty }).slice(0, limit);

  return {
    packages: rankedPackages,
    meta: {
      count: rankedPackages.length,
      mockData: supplierName === "mock",
      liveBookable: false,
      destinationMatched,
      supplier: supplierName
    }
  };
}
