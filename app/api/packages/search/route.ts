import { NextResponse } from "next/server";
import { z } from "zod";
import { searchRankedPackages } from "@/lib/packageSearch";

const optionalPositiveNumber = z.preprocess(
  (value) => (value === "" || value === null || typeof value === "undefined" ? undefined : value),
  z.coerce.number().positive().optional()
);

const preferencesSchema = z
  .object({
    destination: z.string().trim().min(1, "Destination is required."),
    departureAirport: z.string().trim().min(1, "Departure airport is required."),
    dates: z
      .object({
        start: z.string().min(1),
        end: z.string().optional()
      })
      .optional(),
    flexibleMonth: z.string().optional(),
    nights: z.coerce.number().int().min(1, "Nights must be at least 1."),
    travellers: z.coerce.number().int().min(1, "Travellers must be at least 1."),
    budgetTier: z.enum(["low", "medium", "high", "luxury"]),
    maxBudgetPerPerson: optionalPositiveNumber,
    paymentPreference: z.enum(["cheapest", "best-value", "premium"]),
    vibes: z.array(z.string()).default([]),
    settings: z.array(z.string()).default([]),
    atmospheres: z.array(z.string()).default([]),
    hotelStyles: z.array(z.string()).default([]),
    flightPreferences: z.array(z.string()).default([]),
    priority: z.enum(["price", "hotel-quality", "flight-times", "location", "luxury", "overall-value"])
  })
  .refine((preferences) => preferences.vibes.length > 0 || preferences.atmospheres.length > 0, {
    message: "Pick at least one vibe or atmosphere, or choose Not sure.",
    path: ["vibes"]
  });

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = preferencesSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid preferences.",
          issues: parsed.error.flatten()
        },
        { status: 400 }
      );
    }

    const result = await searchRankedPackages(parsed.data);

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      {
        error: "We could not search packages right now. Please try again."
      },
      { status: 500 }
    );
  }
}
