import { describe, expect, it } from "vitest";
import { mockPackages } from "@/lib/mockPackages";
import { searchRankedPackages, selectPackageCandidates } from "@/lib/packageSearch";
import { scoreBudget, scorePackage } from "@/lib/scoring";
import type { HolidayPackage, UserTripPreferences } from "@/lib/types";

function getPackage(packageId: string): HolidayPackage {
  const pkg = mockPackages.find((item) => item.id === packageId);
  if (!pkg) {
    throw new Error(`Missing test package: ${packageId}`);
  }
  return pkg;
}

const basePreferences: UserTripPreferences = {
  destination: "Ibiza",
  departureAirport: "ams",
  flexibleMonth: "July",
  nights: 5,
  travellers: 2,
  budgetTier: "medium",
  paymentPreference: "best-value",
  vibes: ["nightlife", "sunny"],
  settings: ["beach", "island"],
  atmospheres: ["party"],
  hotelStyles: ["resort"],
  flightPreferences: ["direct-only"],
  priority: "overall-value"
};

describe("scoreBudget", () => {
  const valuePackage = getPackage("barcelona-gothic-value");

  it("honors exact max budget thresholds", () => {
    expect(scoreBudget(valuePackage, { ...basePreferences, maxBudgetPerPerson: 500 })).toBe(100);
    expect(scoreBudget(valuePackage, { ...basePreferences, maxBudgetPerPerson: 450 })).toBe(80);
    expect(scoreBudget(valuePackage, { ...basePreferences, maxBudgetPerPerson: 400 })).toBe(50);
    expect(scoreBudget(valuePackage, { ...basePreferences, maxBudgetPerPerson: 380 })).toBe(20);
  });

  it("rewards luxury quality when the user chooses luxury without a hard max", () => {
    const luxuryPackage = getPackage("mallorca-deia-romance");
    const budgetPackage = getPackage("barcelona-gothic-value");

    expect(scoreBudget(luxuryPackage, { ...basePreferences, budgetTier: "luxury" })).toBeGreaterThan(
      scoreBudget(budgetPackage, { ...basePreferences, budgetTier: "luxury" })
    );
  });
});

describe("scorePackage", () => {
  it("penalizes one-stop flights when direct-only is selected", () => {
    const oneStopPackage = getPackage("antalya-kaleici-culture");
    const directOnly = scorePackage(oneStopPackage, {
      ...basePreferences,
      destination: "Antalya",
      flightPreferences: ["direct-only"]
    });
    const oneStopOk = scorePackage(oneStopPackage, {
      ...basePreferences,
      destination: "Antalya",
      flightPreferences: ["one-stop-ok"]
    });

    expect(directOnly.scoreBreakdown.flight).toBeLessThan(oneStopOk.scoreBreakdown.flight);
  });

  it("adds an overall badge to the highest ranked package", async () => {
    const result = await searchRankedPackages(basePreferences);

    expect(result.packages[0].badges).toContain("Best overall match");
    expect(result.packages[0].package.id).toBe("ibiza-san-antonio-party");
  });
});

describe("searchRankedPackages", () => {
  it("returns exact destination matches with personalized total price and airport", async () => {
    const result = await searchRankedPackages({ ...basePreferences, travellers: 3 });

    expect(result.meta).toMatchObject({
      count: 2,
      destinationMatched: true,
      liveBookable: false,
      mockData: true,
      supplier: "mock"
    });
    expect(result.packages[0].package.flight.departureAirport).toBe("AMS");
    expect(result.packages[0].package.totalPrice).toBe(result.packages[0].package.pricePerPerson * 3);
  });

  it("falls back to all mock packages with a destination penalty when no destination is known", async () => {
    const result = await searchRankedPackages(
      {
        ...basePreferences,
        destination: "Madeira",
        vibes: ["wellness", "sunny"],
        settings: ["beach"],
        atmospheres: ["relaxed"],
        hotelStyles: ["boutique"],
        flightPreferences: ["one-stop-ok"]
      },
      { limit: 10 }
    );

    expect(result.meta.destinationMatched).toBe(false);
    expect(result.packages).toHaveLength(10);
    expect(result.packages[0].matchScore).toBeLessThanOrEqual(100);
  });

  it("selects similar destinations before falling back to every package", () => {
    const similar = selectPackageCandidates(mockPackages, "Barcelona");
    const unknown = selectPackageCandidates(mockPackages, "Madeira");

    expect(similar.destinationMatched).toBe(true);
    expect(similar.destinationPenalty).toBe(0);
    expect(unknown.destinationMatched).toBe(false);
    expect(unknown.destinationPenalty).toBe(14);
    expect(unknown.packages).toHaveLength(mockPackages.length);
  });
});
