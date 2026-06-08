export type BudgetTier = "low" | "medium" | "high" | "luxury";
export type PaymentPreference = "cheapest" | "best-value" | "premium";
export type Priority =
  | "price"
  | "hotel-quality"
  | "flight-times"
  | "location"
  | "luxury"
  | "overall-value";

export type HotelBoard = "room-only" | "breakfast" | "half-board" | "all-inclusive";

export interface UserTripPreferences {
  destination: string;
  departureAirport: string;
  dates?: {
    start: string;
    end?: string;
  };
  flexibleMonth?: string;
  nights: number;
  travellers: number;
  budgetTier: BudgetTier;
  maxBudgetPerPerson?: number;
  paymentPreference: PaymentPreference;
  vibes: string[];
  settings: string[];
  atmospheres: string[];
  hotelStyles: string[];
  flightPreferences: string[];
  priority: Priority;
}

export interface HolidayPackage {
  id: string;
  destination: string;
  title: string;
  imageUrl: string;
  pricePerPerson: number;
  totalPrice: number;
  currency: string;
  nights: number;
  hotel: {
    name: string;
    stars: number;
    rating: number;
    area: string;
    board: HotelBoard;
    amenities: string[];
    styleTags: string[];
  };
  flight: {
    airline: string;
    departureAirport: string;
    arrivalAirport: string;
    outboundTime: string;
    returnTime: string;
    stops: number;
    durationHours: number;
    baggageIncluded: boolean;
  };
  transfer?: {
    type: string;
    minutes: number;
    included: boolean;
  };
  vibeTags: string[];
  settingTags: string[];
  atmosphereTags: string[];
  pros: string[];
  cons: string[];
  affiliateUrl?: string;
}

export interface ScoreBreakdown {
  budget: number;
  vibe: number;
  setting: number;
  atmosphere: number;
  hotel: number;
  flight: number;
  value: number;
}

export interface RankedPackage {
  package: HolidayPackage;
  matchScore: number;
  scoreBreakdown: ScoreBreakdown;
  whyRecommended: string;
  tradeoff: string;
  badges: string[];
}

export interface PackageSearchAdapter {
  search(preferences: UserTripPreferences): Promise<HolidayPackage[]> | HolidayPackage[];
}

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}
