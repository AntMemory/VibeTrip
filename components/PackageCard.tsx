"use client";

import { useState } from "react";
import Image from "next/image";
import { AlertCircle, CheckCircle2, ExternalLink, Heart, Info, MapPin, Plane, Star } from "lucide-react";
import type { RankedPackage } from "@/lib/types";
import { cn, formatCurrency, toTitleCase } from "@/lib/utils";

interface PackageCardProps {
  rankedPackage: RankedPackage;
  saved: boolean;
  onSave: (rankedPackage: RankedPackage) => void;
  onViewDetails: (rankedPackage: RankedPackage) => void;
  onAvailability: (packageId: string) => void;
}

export function PackageCard({ rankedPackage, saved, onSave, onViewDetails, onAvailability }: PackageCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const pkg = rankedPackage.package;
  const isTopPick = rankedPackage.badges.includes("Best overall match");

  return (
    <article className="overflow-hidden rounded-lg border border-sky-100 bg-white shadow-glow">
      <div className="grid lg:grid-cols-[0.95fr_1.2fr]">
        <div className="relative min-h-64 bg-gradient-to-br from-lagoon via-sun to-coral">
          {!imageFailed && pkg.imageUrl ? (
            <Image
              src={pkg.imageUrl}
              alt={`${pkg.destination} package`}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="flex h-full min-h-64 items-end p-6 text-white">
              <div>
                <p className="text-sm font-black uppercase">{pkg.destination}</p>
                <p className="mt-2 text-3xl font-black">{pkg.title}</p>
              </div>
            </div>
          )}
          <div className="absolute left-4 top-4 rounded-lg bg-white/94 px-4 py-3 text-center shadow-sm backdrop-blur">
            <p className="text-xs font-black uppercase text-slate-500">Match</p>
            <p className="text-3xl font-black text-lagoon">{rankedPackage.matchScore}</p>
          </div>
          {isTopPick ? (
            <div className="absolute right-4 top-4 rounded-full bg-coral px-4 py-2 text-xs font-black uppercase text-white shadow-lg shadow-coral/25">
              Top pick
            </div>
          ) : null}
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-1 text-sm font-black text-coral">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {pkg.destination}
              </p>
              <h2 className="hero-title mt-2 text-3xl font-black text-ink">{pkg.title}</h2>
              <p className="mt-1 text-sm font-semibold text-slate-500">
                {pkg.nights} nights - {pkg.hotel.area}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black text-ink">{formatCurrency(pkg.pricePerPerson, pkg.currency)} pp</p>
              <p className="text-sm font-bold text-slate-500">{formatCurrency(pkg.totalPrice, pkg.currency)} total</p>
              <p className="mt-1 text-xs font-black uppercase text-slate-400">Mock price</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {rankedPackage.badges.map((badge) => (
              <span key={badge} className="rounded-full bg-mint px-3 py-1 text-xs font-black text-ink">
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-cloud p-4">
              <p className="text-xs font-black uppercase text-slate-400">Hotel</p>
              <p className="mt-1 text-sm font-black text-ink">{pkg.hotel.name}</p>
              <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-slate-600">
                <Star className="h-4 w-4 fill-sun text-sun" aria-hidden="true" />
                {pkg.hotel.stars}-star, {pkg.hotel.rating.toFixed(1)} rating, {toTitleCase(pkg.hotel.board)}
              </p>
            </div>
            <div className="rounded-lg bg-cloud p-4">
              <p className="text-xs font-black uppercase text-slate-400">Flight</p>
              <p className="mt-1 text-sm font-black text-ink">
                {pkg.flight.departureAirport} to {pkg.flight.arrivalAirport}
              </p>
              <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-slate-600">
                <Plane className="h-4 w-4 text-coral" aria-hidden="true" />
                {pkg.flight.airline}, {pkg.flight.stops === 0 ? "direct" : `${pkg.flight.stops} stop`}, {pkg.flight.durationHours.toFixed(1)}h
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <div className="rounded-lg border border-sky-100 p-4">
              <h3 className="text-sm font-black text-ink">Why this fits you</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{rankedPackage.whyRecommended}</p>
            </div>
            <div className="rounded-lg border border-sky-100 p-4">
              <h3 className="text-sm font-black text-ink">The honest tradeoff</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{rankedPackage.tradeoff}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <ul className="space-y-2 text-sm leading-6 text-slate-600">
              {pkg.pros.slice(0, 3).map((pro) => (
                <li key={pro} className="flex gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-lagoon" aria-hidden="true" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
            <ul className="space-y-2 text-sm leading-6 text-slate-600">
              {pkg.cons.slice(0, 2).map((con) => (
                <li key={con} className="flex gap-2">
                  <AlertCircle className="mt-1 h-4 w-4 shrink-0 text-coral" aria-hidden="true" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => onSave(rankedPackage)}
              className={cn(
                "flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-black transition",
                saved
                  ? "border-coral bg-coral text-white"
                  : "border-sky-100 bg-white text-ink hover:border-coral hover:text-coral"
              )}
            >
              <Heart className={cn("h-4 w-4", saved && "fill-white")} aria-hidden="true" />
              {saved ? "Saved" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => onViewDetails(rankedPackage)}
              className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-sky-100 bg-white px-4 text-sm font-black text-ink transition hover:border-lagoon hover:text-lagoon"
            >
              <Info className="h-4 w-4" aria-hidden="true" />
              View details
            </button>
            <button
              type="button"
              onClick={() => onAvailability(pkg.id)}
              className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-coral px-4 text-sm font-black text-white shadow-lg shadow-coral/25 transition hover:bg-[#ee4f4f]"
            >
              Check availability
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
