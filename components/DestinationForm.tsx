"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin, PlaneTakeoff } from "lucide-react";
import { destinationChips } from "@/lib/questions";
import { cn } from "@/lib/utils";

export function DestinationForm() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [departureAirport, setDepartureAirport] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("destination", destination.trim());
    if (departureAirport.trim()) params.set("departureAirport", departureAirport.trim());
    router.push(`/planner?${params.toString()}`);
  }

  function handleChipClick(chip: string) {
    setDestination(chip);
    if (!departureAirport) {
      setDepartureAirport("AMS");
    }
  }

  return (
    <div className="mx-auto mt-8 max-w-4xl">
      <form
        onSubmit={handleSubmit}
        className="grid gap-2 rounded-[28px] border border-white bg-white/96 p-2 text-ink shadow-glow backdrop-blur md:grid-cols-[1.3fr_0.9fr_auto]"
      >
        <label className="flex min-h-16 items-center gap-3 rounded-[22px] px-4 text-left">
          <MapPin className="h-6 w-6 shrink-0 text-[#7b8aaf]" aria-hidden="true" />
          <span className="sr-only">Destination</span>
          <input
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            placeholder="Enter a destination"
            className="w-full bg-transparent text-lg font-semibold outline-none placeholder:text-[#99a4bf]"
          />
        </label>
        <label className="flex min-h-16 items-center gap-3 rounded-[22px] border-t border-slate-100 px-4 text-left md:border-l md:border-t-0">
          <PlaneTakeoff className="h-5 w-5 shrink-0 text-[#7b8aaf]" aria-hidden="true" />
          <span className="sr-only">Departure airport</span>
          <input
            value={departureAirport}
            onChange={(event) => setDepartureAirport(event.target.value)}
            placeholder="Departure airport"
            className="w-full bg-transparent text-base font-semibold outline-none placeholder:text-[#99a4bf]"
          />
        </label>
        <button
          type="submit"
          className="flex min-h-16 items-center justify-center gap-3 rounded-[22px] bg-coral px-7 text-base font-black text-white shadow-lg shadow-coral/30 transition hover:bg-[#ee4f4f]"
        >
          Start planning
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </form>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {destinationChips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => handleChipClick(chip)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-black backdrop-blur transition",
              destination === chip
                ? "border-coral bg-coral text-white shadow-lg shadow-coral/20"
                : "border-white/90 bg-white/76 text-ink shadow-sm hover:bg-white"
            )}
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
