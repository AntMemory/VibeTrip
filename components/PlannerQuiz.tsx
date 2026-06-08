"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Minus, Plus, Users } from "lucide-react";
import { LoadingMatch } from "@/components/LoadingMatch";
import { OptionChip } from "@/components/OptionChip";
import { ProgressBar } from "@/components/ProgressBar";
import { QuizStep } from "@/components/QuizStep";
import { ResultsList } from "@/components/ResultsList";
import { SiteNav } from "@/components/SiteNav";
import {
  atmosphereOptions,
  budgetTierOptions,
  destinationChips,
  flightPreferenceOptions,
  hotelStyleOptions,
  paymentPreferenceOptions,
  priorityOptions,
  settingOptions,
  vibeOptions
} from "@/lib/questions";
import { trackQuizCompleted, trackQuizStarted } from "@/lib/analytics";
import type { BudgetTier, PaymentPreference, Priority, RankedPackage, UserTripPreferences } from "@/lib/types";
import { cn } from "@/lib/utils";

type PlannerStatus = "quiz" | "loading" | "results";
type StepKey = "basics" | "budget" | "vibe" | "setting" | "atmosphere" | "hotel" | "flight" | "priority";
type ArrayPreferenceKey = "vibes" | "settings" | "atmospheres" | "hotelStyles" | "flightPreferences";

const steps: Array<{ key: StepKey; eyebrow: string; title: string; description?: string }> = [
  {
    key: "basics",
    eyebrow: "Trip basics",
    title: "What kind of trip are we planning?",
    description: "Start with the essentials. Flexible dates are fine for the MVP."
  },
  {
    key: "budget",
    eyebrow: "Budget",
    title: "What budget lane feels right?",
    description: "This helps the matcher decide whether to protect price, comfort, or polish."
  },
  {
    key: "vibe",
    eyebrow: "Vibe",
    title: "Pick your holiday vibe",
    description: "Choose as many as feel true. Not sure is a perfectly valid mood."
  },
  {
    key: "setting",
    eyebrow: "Setting",
    title: "Where should the trip live?",
    description: "Beach, city, island, resort, old town, or somewhere in between."
  },
  {
    key: "atmosphere",
    eyebrow: "Atmosphere",
    title: "What should the atmosphere feel like?",
    description: "This is about the pace of the trip once you are there."
  },
  {
    key: "hotel",
    eyebrow: "Hotel style",
    title: "What hotel style fits?",
    description: "Pick the stay types that would make the trip feel easy."
  },
  {
    key: "flight",
    eyebrow: "Flights",
    title: "Any flight preferences?",
    description: "The mock packages include flight summaries so the match can weigh convenience."
  },
  {
    key: "priority",
    eyebrow: "Priority",
    title: "What should we optimize for?",
    description: "One choice. This changes how the score balances the tradeoffs."
  }
];

const flexibleMonthOptions = ["June", "July", "August", "September", "October", "Flexible"];
const airportOptions = ["AMS", "LHR", "BER", "CDG", "MAN"];
const budgetCapOptions = [500, 900, 1500, 2200];

function defaultPreferences(initialDestination: string, initialDepartureAirport: string): UserTripPreferences {
  return {
    destination: initialDestination,
    departureAirport: initialDepartureAirport,
    flexibleMonth: "",
    nights: 5,
    travellers: 2,
    budgetTier: "medium",
    paymentPreference: "best-value",
    vibes: [],
    settings: [],
    atmospheres: [],
    hotelStyles: [],
    flightPreferences: [],
    priority: "overall-value"
  };
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

interface PlannerQuizProps {
  initialDestination: string;
  initialDepartureAirport: string;
}

export function PlannerQuiz({ initialDestination, initialDepartureAirport }: PlannerQuizProps) {
  const [preferences, setPreferences] = useState<UserTripPreferences>(() =>
    defaultPreferences(initialDestination, initialDepartureAirport)
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [status, setStatus] = useState<PlannerStatus>("quiz");
  const [results, setResults] = useState<RankedPackage[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    trackQuizStarted();
  }, []);

  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  const canContinue = useMemo(() => {
    if (step.key === "basics") {
      return (
        preferences.destination.trim().length > 0 &&
        preferences.departureAirport.trim().length > 0 &&
        preferences.nights >= 1 &&
        preferences.travellers >= 1
      );
    }

    if (step.key === "vibe") {
      return preferences.vibes.length > 0;
    }

    if (step.key === "atmosphere") {
      return preferences.atmospheres.length > 0;
    }

    return true;
  }, [preferences, step.key]);

  function updatePreference<Key extends keyof UserTripPreferences>(key: Key, value: UserTripPreferences[Key]) {
    setPreferences((current) => ({ ...current, [key]: value }));
  }

  function toggleArrayValue(key: ArrayPreferenceKey, value: string) {
    setPreferences((current) => {
      const currentValues = current[key];
      if (value === "not-sure") {
        return { ...current, [key]: currentValues.includes(value) ? [] : ["not-sure"] };
      }

      const withoutNotSure = currentValues.filter((item) => item !== "not-sure");
      const exists = withoutNotSure.includes(value);
      return {
        ...current,
        [key]: exists ? withoutNotSure.filter((item) => item !== value) : [...withoutNotSure, value]
      };
    });
  }

  function handleNumberChange(key: "nights" | "travellers", value: string) {
    const parsed = Number(value);
    updatePreference(key, Number.isFinite(parsed) && parsed >= 1 ? parsed : 1);
  }

  function adjustNumber(key: "nights" | "travellers", delta: number) {
    setPreferences((current) => ({
      ...current,
      [key]: Math.max(1, current[key] + delta)
    }));
  }

  function renderStepper(key: "nights" | "travellers", label: string, helper: string) {
    const Icon = key === "travellers" ? Users : CalendarDays;

    return (
      <div className="rounded-lg border border-sky-100 bg-white p-4">
        <div className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-lagoon" aria-hidden="true" />
          <div>
            <p className="text-sm font-black text-ink">{label}</p>
            <p className="text-xs font-bold text-slate-500">{helper}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => adjustNumber(key, -1)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-cloud text-ink transition hover:bg-mint"
            aria-label={`Decrease ${label.toLowerCase()}`}
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <input
            type="number"
            min={1}
            value={preferences[key]}
            onChange={(event) => handleNumberChange(key, event.target.value)}
            className="h-11 w-20 rounded-lg border border-sky-100 bg-white text-center text-xl font-black text-ink outline-none"
          />
          <button
            type="button"
            onClick={() => adjustNumber(key, 1)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-cloud text-ink transition hover:bg-mint"
            aria-label={`Increase ${label.toLowerCase()}`}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  async function searchPackages() {
    if (preferences.vibes.length === 0 && preferences.atmospheres.length === 0) {
      setStepIndex(2);
      setError("Pick at least one vibe or atmosphere, or choose Not sure.");
      return;
    }

    setError("");
    setStatus("loading");

    try {
      const responsePromise = fetch("/api/packages/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(preferences)
      });

      const [response] = await Promise.all([responsePromise, wait(1250)]);
      const payload = (await response.json()) as { packages?: RankedPackage[]; error?: string };

      if (!response.ok || !payload.packages) {
        throw new Error(payload.error ?? "Search failed.");
      }

      setResults(payload.packages);
      trackQuizCompleted();
      setStatus("results");
    } catch (searchError) {
      setStatus("quiz");
      setError(searchError instanceof Error ? searchError.message : "Something went wrong while matching packages.");
    }
  }

  function handleNext() {
    if (!canContinue) {
      setError(step.key === "basics" ? "Destination, departure airport, nights, and travellers are required." : "Choose an option to continue.");
      return;
    }

    setError("");

    if (isLastStep) {
      void searchPackages();
      return;
    }

    setStepIndex((current) => current + 1);
  }

  function handleBack() {
    setError("");
    setStepIndex((current) => Math.max(0, current - 1));
  }

  function renderBasics() {
    return (
      <div className="grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-sm font-black text-ink">Destination</span>
            <input
              value={preferences.destination}
              onChange={(event) => updatePreference("destination", event.target.value)}
              placeholder="Barcelona, Bali, Lisbon..."
              className="min-h-12 rounded-lg border border-sky-100 bg-white px-4 font-semibold text-ink outline-none"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-black text-ink">Departure airport</span>
            <input
              value={preferences.departureAirport}
              onChange={(event) => updatePreference("departureAirport", event.target.value)}
              placeholder="AMS, LHR, BER..."
              className="min-h-12 rounded-lg border border-sky-100 bg-white px-4 font-semibold text-ink outline-none"
            />
          </label>
        </div>

        <div className="grid gap-3">
          <div>
            <p className="mb-2 text-sm font-black text-ink">Popular starts</p>
            <div className="flex flex-wrap gap-2">
              {destinationChips.slice(0, 6).map((destination) => (
                <button
                  key={destination}
                  type="button"
                  onClick={() => updatePreference("destination", destination)}
                  className={cn(
                    "rounded-full border px-3 py-2 text-xs font-black transition",
                    preferences.destination === destination
                      ? "border-coral bg-coral text-white"
                      : "border-sky-100 bg-white text-ink hover:border-lagoon"
                  )}
                >
                  {destination}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-black text-ink">Airport shortcuts</p>
            <div className="flex flex-wrap gap-2">
              {airportOptions.map((airport) => (
                <button
                  key={airport}
                  type="button"
                  onClick={() => updatePreference("departureAirport", airport)}
                  className={cn(
                    "rounded-full border px-3 py-2 text-xs font-black transition",
                    preferences.departureAirport.toUpperCase() === airport
                      ? "border-lagoon bg-mint text-ink"
                      : "border-sky-100 bg-white text-ink hover:border-lagoon"
                  )}
                >
                  {airport}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1.2fr_0.9fr_0.9fr]">
          <div className="rounded-lg border border-sky-100 bg-white p-4">
            <label className="grid gap-2">
              <span className="text-sm font-black text-ink">Dates or flexible month</span>
              <input
                value={preferences.flexibleMonth ?? ""}
                onChange={(event) => updatePreference("flexibleMonth", event.target.value)}
                placeholder="August, autumn, flexible"
                className="min-h-12 rounded-lg border border-sky-100 bg-cloud px-4 font-semibold text-ink outline-none"
              />
            </label>
            <div className="mt-3 flex flex-wrap gap-2">
              {flexibleMonthOptions.map((month) => (
                <button
                  key={month}
                  type="button"
                  onClick={() => updatePreference("flexibleMonth", month)}
                  className={cn(
                    "rounded-full border px-3 py-2 text-xs font-black transition",
                    preferences.flexibleMonth === month
                      ? "border-coral bg-coral text-white"
                      : "border-sky-100 bg-white text-ink hover:border-lagoon"
                  )}
                >
                  {month}
                </button>
              ))}
            </div>
          </div>
          {renderStepper("nights", "Nights", "How long should it feel?")}
          {renderStepper("travellers", "Travellers", "People in the package")}
        </div>
      </div>
    );
  }

  function renderBudget() {
    return (
      <div className="grid gap-6">
        <div className="grid gap-3 sm:grid-cols-2">
          {budgetTierOptions.map((option) => (
            <OptionChip
              key={option.value}
              label={option.label}
              description={option.description}
              selected={preferences.budgetTier === option.value}
              onClick={() => updatePreference("budgetTier", option.value as BudgetTier)}
            />
          ))}
        </div>

        <div className="grid gap-2">
          <label className="grid gap-2">
            <span className="text-sm font-black text-ink">Optional max budget per person</span>
            <input
              type="number"
              min={1}
              value={preferences.maxBudgetPerPerson ?? ""}
              onChange={(event) =>
                updatePreference(
                  "maxBudgetPerPerson",
                  event.target.value ? Number(event.target.value) : undefined
                )
              }
              placeholder="900"
              className="min-h-12 rounded-lg border border-sky-100 bg-white px-4 font-semibold text-ink outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {budgetCapOptions.map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => updatePreference("maxBudgetPerPerson", amount)}
                className={cn(
                  "rounded-full border px-3 py-2 text-xs font-black transition",
                  preferences.maxBudgetPerPerson === amount
                    ? "border-coral bg-coral text-white"
                    : "border-sky-100 bg-white text-ink hover:border-lagoon"
                )}
              >
                EUR {amount}
              </button>
            ))}
            <button
              type="button"
              onClick={() => updatePreference("maxBudgetPerPerson", undefined)}
              className={cn(
                "rounded-full border px-3 py-2 text-xs font-black transition",
                preferences.maxBudgetPerPerson
                  ? "border-sky-100 bg-white text-ink hover:border-lagoon"
                  : "border-lagoon bg-mint text-ink"
              )}
            >
              No exact max
            </button>
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-black text-ink">Payment preference</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {paymentPreferenceOptions.map((option) => (
              <OptionChip
                key={option.value}
                label={option.label}
                selected={preferences.paymentPreference === option.value}
                onClick={() => updatePreference("paymentPreference", option.value as PaymentPreference)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  function renderChipGrid(key: ArrayPreferenceKey, options: Array<{ value: string; label: string; description?: string }>) {
    return (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((option) => (
          <OptionChip
            key={option.value}
            label={option.label}
            description={option.description}
            selected={preferences[key].includes(option.value)}
            onClick={() => toggleArrayValue(key, option.value)}
          />
        ))}
      </div>
    );
  }

  function renderPriority() {
    return (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {priorityOptions.map((option) => (
          <OptionChip
            key={option.value}
            label={option.label}
            description={option.description}
            selected={preferences.priority === option.value}
            onClick={() => updatePreference("priority", option.value as Priority)}
          />
        ))}
      </div>
    );
  }

  function renderStepContent() {
    switch (step.key) {
      case "basics":
        return renderBasics();
      case "budget":
        return renderBudget();
      case "vibe":
        return renderChipGrid("vibes", vibeOptions);
      case "setting":
        return renderChipGrid("settings", settingOptions);
      case "atmosphere":
        return renderChipGrid("atmospheres", atmosphereOptions);
      case "hotel":
        return renderChipGrid("hotelStyles", hotelStyleOptions);
      case "flight":
        return renderChipGrid("flightPreferences", flightPreferenceOptions);
      case "priority":
        return renderPriority();
      default:
        return null;
    }
  }

  if (status === "loading") {
    return <LoadingMatch />;
  }

  if (status === "results") {
    return (
      <ResultsList
        packages={results}
        preferences={preferences}
        onEditPreferences={() => {
          setStatus("quiz");
          setStepIndex(0);
        }}
      />
    );
  }

  return (
    <main className="min-h-screen bg-cloud">
      <SiteNav compact />
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-black uppercase text-lagoon">Planner</p>
          <span className="rounded-full bg-white px-4 py-2 text-xs font-black uppercase text-slate-500 shadow-sm">
            Guided quiz
          </span>
        </div>

        <ProgressBar current={stepIndex + 1} total={steps.length} />

        <div className="mt-6">
          <QuizStep eyebrow={step.eyebrow} title={step.title} description={step.description}>
            {renderStepContent()}
          </QuizStep>
        </div>

        {error ? (
          <div className="mt-4 rounded-lg border border-coral/25 bg-white px-4 py-3 text-sm font-bold text-coral shadow-sm">
            {error}
          </div>
        ) : null}

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBack}
            disabled={stepIndex === 0}
            className={cn(
              "flex min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-black transition",
              stepIndex === 0
                ? "cursor-not-allowed border-sky-100 bg-white/60 text-slate-300"
                : "border-sky-100 bg-white text-ink shadow-sm hover:border-lagoon hover:text-lagoon"
            )}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!canContinue}
            className={cn(
              "flex min-h-11 items-center gap-2 rounded-lg px-5 text-sm font-black shadow-lg transition",
              canContinue
                ? "bg-coral text-white shadow-coral/25 hover:bg-[#ed574d]"
                : "cursor-not-allowed bg-slate-200 text-slate-400 shadow-none"
            )}
          >
            {isLastStep ? "Show my matches" : "Next"}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
