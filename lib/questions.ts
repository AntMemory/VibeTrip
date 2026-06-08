import type { BudgetTier, PaymentPreference, Priority, SelectOption } from "@/lib/types";

export const destinationChips = [
  "Barcelona",
  "Ibiza",
  "Mallorca",
  "Lisbon",
  "Antalya",
  "Dubai",
  "Crete",
  "Bali"
];

export const budgetTierOptions: Array<SelectOption & { value: BudgetTier }> = [
  { value: "low", label: "Keep it lean", description: "Simple stays and sharper prices." },
  { value: "medium", label: "Comfort sweet spot", description: "Good hotels without overspending." },
  { value: "high", label: "Treat ourselves", description: "Better locations, smoother details." },
  { value: "luxury", label: "Go luxe", description: "Premium hotels and standout extras." }
];

export const paymentPreferenceOptions: Array<SelectOption & { value: PaymentPreference }> = [
  { value: "best-value", label: "Best value" },
  { value: "cheapest", label: "Cheapest" },
  { value: "premium", label: "Premium feel" }
];

export const vibeOptions: SelectOption[] = [
  { value: "sunny", label: "Sunny" },
  { value: "tropical", label: "Tropical" },
  { value: "luxurious", label: "Luxurious" },
  { value: "cultural", label: "Cultural" },
  { value: "romantic", label: "Romantic" },
  { value: "adventurous", label: "Adventurous" },
  { value: "nightlife", label: "Nightlife" },
  { value: "wellness", label: "Wellness" },
  { value: "foodie", label: "Foodie" },
  { value: "family", label: "Family" },
  { value: "not-sure", label: "Not sure" }
];

export const settingOptions: SelectOption[] = [
  { value: "beach", label: "Beach" },
  { value: "city", label: "City" },
  { value: "island", label: "Island" },
  { value: "forest", label: "Forest" },
  { value: "mountains", label: "Mountains" },
  { value: "resort", label: "Resort" },
  { value: "historic-center", label: "Historic center" },
  { value: "not-sure", label: "Not sure" }
];

export const atmosphereOptions: SelectOption[] = [
  { value: "relaxed", label: "Relaxed" },
  { value: "party", label: "Party" },
  { value: "romantic", label: "Romantic" },
  { value: "quiet", label: "Quiet" },
  { value: "social", label: "Social" },
  { value: "family-friendly", label: "Family friendly" },
  { value: "premium", label: "Premium" },
  { value: "lively", label: "Lively" },
  { value: "not-sure", label: "Not sure" }
];

export const hotelStyleOptions: SelectOption[] = [
  { value: "clean-budget", label: "Clean budget" },
  { value: "boutique", label: "Boutique" },
  { value: "resort", label: "Resort" },
  { value: "all-inclusive", label: "All inclusive" },
  { value: "luxury", label: "Luxury" },
  { value: "adults-only", label: "Adults only" },
  { value: "family-friendly", label: "Family friendly" },
  { value: "central", label: "Central" },
  { value: "beachfront", label: "Beachfront" },
  { value: "not-sure", label: "Not sure" }
];

export const flightPreferenceOptions: SelectOption[] = [
  { value: "direct-only", label: "Direct only" },
  { value: "shortest-travel-time", label: "Shortest travel time" },
  { value: "cheapest", label: "Cheapest" },
  { value: "no-early-morning", label: "No early morning" },
  { value: "no-late-arrival", label: "No late arrival" },
  { value: "one-stop-ok", label: "One stop is fine" },
  { value: "not-sure", label: "Not sure" }
];

export const priorityOptions: Array<SelectOption & { value: Priority }> = [
  { value: "overall-value", label: "Overall value" },
  { value: "price", label: "Price" },
  { value: "hotel-quality", label: "Hotel quality" },
  { value: "flight-times", label: "Flight times" },
  { value: "location", label: "Location" },
  { value: "luxury", label: "Luxury" }
];
