import type { HolidayPackage, Priority, RankedPackage, ScoreBreakdown, UserTripPreferences } from "@/lib/types";
import { clamp, normalizeTag, overlapCount, selectedValues } from "@/lib/utils";

type WeightMap = Record<keyof ScoreBreakdown, number>;

const priorityWeights: Record<Priority, WeightMap> = {
  price: {
    budget: 0.35,
    vibe: 0.1,
    setting: 0.08,
    atmosphere: 0.07,
    hotel: 0.12,
    flight: 0.08,
    value: 0.2
  },
  "hotel-quality": {
    budget: 0.1,
    vibe: 0.1,
    setting: 0.08,
    atmosphere: 0.07,
    hotel: 0.35,
    flight: 0.1,
    value: 0.2
  },
  "flight-times": {
    budget: 0.12,
    vibe: 0.09,
    setting: 0.07,
    atmosphere: 0.07,
    hotel: 0.12,
    flight: 0.35,
    value: 0.18
  },
  location: {
    budget: 0.1,
    vibe: 0.12,
    setting: 0.23,
    atmosphere: 0.22,
    hotel: 0.13,
    flight: 0.08,
    value: 0.12
  },
  luxury: {
    budget: 0.06,
    vibe: 0.17,
    setting: 0.08,
    atmosphere: 0.1,
    hotel: 0.3,
    flight: 0.09,
    value: 0.2
  },
  "overall-value": {
    budget: 0.17,
    vibe: 0.15,
    setting: 0.12,
    atmosphere: 0.11,
    hotel: 0.17,
    flight: 0.12,
    value: 0.16
  }
};

const boardScores: Record<HolidayPackage["hotel"]["board"], number> = {
  "room-only": 54,
  breakfast: 68,
  "half-board": 80,
  "all-inclusive": 94
};

export function scoreBudget(pkg: HolidayPackage, preferences: UserTripPreferences) {
  const price = pkg.pricePerPerson;

  if (preferences.maxBudgetPerPerson && preferences.maxBudgetPerPerson > 0) {
    const max = preferences.maxBudgetPerPerson;
    if (price <= max) return 100;
    if (price <= max * 1.1) return 80;
    if (price <= max * 1.25) return 50;
    return 20;
  }

  if (preferences.budgetTier === "luxury") {
    const qualityReward = pkg.hotel.rating * 8 + pkg.hotel.stars * 8;
    const luxuryTagReward = pkg.vibeTags.map(normalizeTag).includes("luxurious") ? 12 : 0;
    return clamp(42 + qualityReward + luxuryTagReward);
  }

  const thresholds = {
    low: [500, 700, 900],
    medium: [900, 1100, 1400],
    high: [1500, 1900, 2300]
  } satisfies Record<Exclude<UserTripPreferences["budgetTier"], "luxury">, number[]>;

  const [ideal, stretch, high] = thresholds[preferences.budgetTier];
  if (price <= ideal) return 100;
  if (price <= stretch) return 78;
  if (price <= high) return 52;
  return 24;
}

function scoreOverlap(selected: string[], tags: string[], neutralScore = 70) {
  const picked = selectedValues(selected);
  if (picked.length === 0) {
    return neutralScore;
  }

  const matches = overlapCount(picked, tags);
  if (matches === 0) {
    return 22;
  }

  const ratio = matches / picked.length;
  return clamp(24 + ratio * 70 + Math.min(matches, 3) * 2);
}

function scoreHotel(pkg: HolidayPackage, preferences: UserTripPreferences) {
  const wanted = selectedValues(preferences.hotelStyles);
  const hotelTags = [
    ...pkg.hotel.styleTags,
    ...pkg.hotel.amenities,
    pkg.hotel.board,
    pkg.hotel.area,
    ...pkg.settingTags,
    ...pkg.atmosphereTags
  ];
  const styleScore = scoreOverlap(wanted, hotelTags, 72);
  const ratingScore = clamp((pkg.hotel.rating / 5) * 100);
  const starScore = clamp((pkg.hotel.stars / 5) * 100);
  const boardBonus =
    wanted.includes("all-inclusive") && pkg.hotel.board === "all-inclusive"
      ? 12
      : wanted.includes("resort") && pkg.hotel.styleTags.map(normalizeTag).includes("resort")
        ? 6
        : 0;

  return clamp(styleScore * 0.45 + ratingScore * 0.35 + starScore * 0.2 + boardBonus);
}

function parseHour(time: string) {
  const [hours = "12", minutes = "0"] = time.split(":");
  return Number(hours) + Number(minutes) / 60;
}

function scoreFlight(pkg: HolidayPackage, preferences: UserTripPreferences) {
  const wanted = selectedValues(preferences.flightPreferences);
  let score = 72;

  if (pkg.flight.stops === 0) {
    score += 8;
  }

  if (pkg.flight.baggageIncluded) {
    score += 4;
  }

  if (wanted.includes("direct-only")) {
    score += pkg.flight.stops === 0 ? 18 : -36;
  }

  if (wanted.includes("one-stop-ok")) {
    score += pkg.flight.stops <= 1 ? 8 : -10;
  }

  if (wanted.includes("shortest-travel-time")) {
    const durationScore = clamp(110 - pkg.flight.durationHours * 9);
    score = score * 0.55 + durationScore * 0.45;
  }

  if (wanted.includes("cheapest")) {
    score += pkg.pricePerPerson <= 700 ? 10 : pkg.pricePerPerson <= 1100 ? 3 : -8;
  }

  if (wanted.includes("no-early-morning")) {
    score += parseHour(pkg.flight.outboundTime) < 7 ? -25 : 8;
  }

  if (wanted.includes("no-late-arrival")) {
    score += parseHour(pkg.flight.returnTime) >= 23 ? -22 : 8;
  }

  return clamp(score);
}

function scoreValue(pkg: HolidayPackage, preferences: UserTripPreferences) {
  const ratingScore = clamp((pkg.hotel.rating / 5) * 100);
  const starScore = clamp((pkg.hotel.stars / 5) * 100);
  const boardScore = boardScores[pkg.hotel.board];
  const extrasScore =
    52 +
    (pkg.flight.baggageIncluded ? 18 : 0) +
    (pkg.transfer?.included ? 16 : 0) +
    (pkg.hotel.amenities.some((amenity) => ["spa", "pool", "kids-club", "private-beach"].includes(normalizeTag(amenity)))
      ? 10
      : 0);
  const priceScore = scoreBudget(pkg, preferences);

  return clamp(ratingScore * 0.28 + starScore * 0.18 + boardScore * 0.17 + extrasScore * 0.12 + priceScore * 0.25);
}

function createBreakdown(pkg: HolidayPackage, preferences: UserTripPreferences): ScoreBreakdown {
  return {
    budget: Math.round(scoreBudget(pkg, preferences)),
    vibe: Math.round(scoreOverlap(preferences.vibes, pkg.vibeTags)),
    setting: Math.round(scoreOverlap(preferences.settings, pkg.settingTags)),
    atmosphere: Math.round(scoreOverlap(preferences.atmospheres, pkg.atmosphereTags)),
    hotel: Math.round(scoreHotel(pkg, preferences)),
    flight: Math.round(scoreFlight(pkg, preferences)),
    value: Math.round(scoreValue(pkg, preferences))
  };
}

function weightedScore(breakdown: ScoreBreakdown, priority: Priority) {
  const weights = priorityWeights[priority];
  return Object.entries(weights).reduce((total, [key, weight]) => {
    return total + breakdown[key as keyof ScoreBreakdown] * weight;
  }, 0);
}

function labelForFactor(factor: keyof ScoreBreakdown) {
  const labels: Record<keyof ScoreBreakdown, string> = {
    budget: "the price fits your budget",
    vibe: "the trip vibe lines up",
    setting: "the setting matches what you picked",
    atmosphere: "the pace feels right",
    hotel: "the hotel style and rating are strong",
    flight: "the flights are convenient",
    value: "the package includes useful value extras"
  };

  return labels[factor];
}

function generateWhyRecommended(pkg: HolidayPackage, breakdown: ScoreBreakdown) {
  const topFactors = Object.entries(breakdown)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([factor]) => labelForFactor(factor as keyof ScoreBreakdown));

  return `${pkg.title} is a strong match because ${topFactors.join(" and ")}.`;
}

function generateTradeoff(pkg: HolidayPackage, breakdown: ScoreBreakdown) {
  const weakest = Object.entries(breakdown).sort(([, a], [, b]) => a - b)[0]?.[0] as keyof ScoreBreakdown | undefined;

  if (weakest === "budget" && breakdown.budget < 55) {
    return `The honest tradeoff: this stretches the budget compared with simpler options.`;
  }

  if (weakest === "flight" && breakdown.flight < 60) {
    return `The honest tradeoff: the flight plan is less smooth than the stay itself.`;
  }

  if (weakest === "setting" && breakdown.setting < 55) {
    return `The honest tradeoff: the location is not the cleanest match for your preferred setting.`;
  }

  if (weakest === "hotel" && breakdown.hotel < 60) {
    return `The honest tradeoff: the hotel is practical, not pampering.`;
  }

  return `The honest tradeoff: ${pkg.cons[0] ?? "it is a good fit, but not perfect on every detail"}.`;
}

function generateBadges(pkg: HolidayPackage, breakdown: ScoreBreakdown, preferences: UserTripPreferences) {
  const badges = new Set<string>();
  const normalizedVibes = pkg.vibeTags.map(normalizeTag);
  const normalizedSettings = pkg.settingTags.map(normalizeTag);
  const normalizedAtmosphere = pkg.atmosphereTags.map(normalizeTag);
  const normalizedStyles = pkg.hotel.styleTags.map(normalizeTag);

  if (breakdown.value >= 84 && breakdown.budget >= 70) badges.add("Great value");
  if (breakdown.hotel >= 88) badges.add("Best hotel");
  if (normalizedVibes.includes("nightlife") || normalizedAtmosphere.includes("party")) badges.add("Best for nightlife");
  if (normalizedSettings.includes("beach") && normalizedAtmosphere.includes("relaxed")) badges.add("Relaxed beach pick");
  if (normalizedVibes.includes("luxurious") || normalizedStyles.includes("luxury")) badges.add("Luxury feel");
  if (breakdown.budget >= 92 && pkg.pricePerPerson <= 650) badges.add("Cheapest good option");
  if (preferences.priority === "flight-times" && breakdown.flight >= 86) badges.add("Smooth flights");
  if (normalizedVibes.includes("family") || normalizedStyles.includes("family-friendly")) badges.add("Family friendly");

  return Array.from(badges).slice(0, 4);
}

export function scorePackage(
  pkg: HolidayPackage,
  preferences: UserTripPreferences,
  options: { destinationPenalty?: number } = {}
): RankedPackage {
  const scoreBreakdown = createBreakdown(pkg, preferences);
  const destinationPenalty = options.destinationPenalty ?? 0;
  const luxuryNudge =
    preferences.priority === "luxury" && pkg.vibeTags.map(normalizeTag).includes("luxurious") ? 4 : 0;
  const matchScore = Math.round(clamp(weightedScore(scoreBreakdown, preferences.priority) + luxuryNudge - destinationPenalty));

  return {
    package: pkg,
    matchScore,
    scoreBreakdown,
    whyRecommended: generateWhyRecommended(pkg, scoreBreakdown),
    tradeoff: generateTradeoff(pkg, scoreBreakdown),
    badges: generateBadges(pkg, scoreBreakdown, preferences)
  };
}

export function rankPackages(
  packages: HolidayPackage[],
  preferences: UserTripPreferences,
  options: { destinationPenalty?: number } = {}
) {
  const ranked = packages
    .map((pkg) => scorePackage(pkg, preferences, options))
    .sort((a, b) => b.matchScore - a.matchScore);

  const cheapestQualified = ranked
    .filter((item) => item.matchScore >= 65)
    .sort((a, b) => a.package.pricePerPerson - b.package.pricePerPerson)[0]?.package.id;

  return ranked.map((item, index) => {
    const badges = new Set(item.badges);
    if (index === 0) badges.add("Best overall match");
    if (item.package.id === cheapestQualified) badges.add("Cheapest good option");

    return {
      ...item,
      badges: Array.from(badges).slice(0, 4)
    };
  });
}
