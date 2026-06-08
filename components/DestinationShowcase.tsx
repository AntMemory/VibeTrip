import Image from "next/image";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { mockPackages } from "@/lib/mockPackages";
import { formatCurrency, toTitleCase } from "@/lib/utils";

const destinationOrder = [
  "Barcelona",
  "Ibiza",
  "Mallorca",
  "Lisbon",
  "Antalya",
  "Crete",
  "Dubai",
  "Bali",
  "Amsterdam",
  "Paris"
];

const destinationCopy: Record<string, string> = {
  Barcelona: "City beaches, tapas nights, and boutique stays close to the action.",
  Ibiza: "Choose party sunsets, quiet wellness corners, or a little of both.",
  Mallorca: "Soft beaches, family resorts, mountain romance, and easy flights.",
  Lisbon: "Foodie streets, historic hills, and coastal hotels within reach.",
  Antalya: "Sun-soaked resorts, old-town charm, and strong all-inclusive value.",
  Crete: "Island culture, beach resorts, harbour towns, and slow sunny days.",
  Dubai: "Skyline hotels, beach clubs, premium service, and desert-warm evenings.",
  Bali: "Tropical wellness, beach clubs, rice fields, and longer-haul adventure.",
  Amsterdam: "Canals, culture, food, design hotels, and quick city breaks.",
  Paris: "Romance, food, family parks, boutique hotels, and easy short flights."
};

interface DestinationSummary {
  destination: string;
  imageUrl: string;
  packageCount: number;
  startingPrice: number;
  copy: string;
  tags: string[];
}

function getTopTags(destination: string) {
  const ignoredTags = new Set(["budget", "beach", "city"]);
  const counts = new Map<string, number>();

  mockPackages
    .filter((pkg) => pkg.destination === destination)
    .flatMap((pkg) => [...pkg.vibeTags, ...pkg.atmosphereTags])
    .map((tag) => tag.toLowerCase())
    .filter((tag) => !ignoredTags.has(tag))
    .forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1));

  return Array.from(counts.entries())
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([tag]) => tag);
}

function getDestinationSummaries() {
  return destinationOrder
    .map((destination) => {
      const packages = mockPackages.filter((pkg) => pkg.destination === destination);
      const heroPackage = packages.sort((a, b) => b.hotel.rating - a.hotel.rating)[0];

      if (!heroPackage) {
        return null;
      }

      return {
        destination,
        imageUrl: heroPackage.imageUrl,
        packageCount: packages.length,
        startingPrice: Math.min(...packages.map((pkg) => pkg.pricePerPerson)),
        copy: destinationCopy[destination],
        tags: getTopTags(destination)
      };
    })
    .filter((summary): summary is DestinationSummary => summary !== null);
}

export function DestinationShowcase() {
  const summaries = getDestinationSummaries();
  const spotlightPackages = [
    mockPackages.find((pkg) => pkg.id === "ibiza-san-antonio-party"),
    mockPackages.find((pkg) => pkg.id === "mallorca-alcudia-family"),
    mockPackages.find((pkg) => pkg.id === "bali-ubud-wellness")
  ].filter((pkg): pkg is NonNullable<typeof pkg> => pkg !== undefined);

  return (
    <>
      <section id="destinations" className="px-4 pb-16 pt-2 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase text-lagoon">Destinations</p>
              <h2 className="hero-title mt-2 text-4xl font-black text-ink sm:text-6xl">Start with somewhere tempting</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
                Browse the mock catalog by destination, then jump straight into a tailored planner flow.
              </p>
            </div>
            <a
              href="/planner"
              className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-coral px-5 text-sm font-black text-white shadow-lg shadow-coral/25 transition hover:bg-[#ee4f4f]"
            >
              Plan from scratch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {summaries.map((summary) => (
              <a
                key={summary.destination}
                href={`/planner?destination=${encodeURIComponent(summary.destination)}&departureAirport=AMS`}
                className="group overflow-hidden rounded-lg border border-sky-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mint">
                  <Image
                    src={summary.imageUrl}
                    alt={`${summary.destination} travel inspiration`}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/62 via-ink/12 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 text-white">
                    <div>
                      <p className="flex items-center gap-1 text-xs font-black uppercase">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {summary.packageCount} packages
                      </p>
                      <h3 className="hero-title mt-1 text-2xl font-black">{summary.destination}</h3>
                    </div>
                    <span className="rounded-full bg-white/92 px-3 py-1 text-xs font-black text-ink">
                      From {formatCurrency(summary.startingPrice)}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="min-h-12 text-sm font-semibold leading-6 text-slate-600">{summary.copy}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {summary.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-mint px-3 py-1 text-xs font-black text-ink">
                        {toTitleCase(tag)}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-lg border border-sky-100 bg-white p-5 shadow-glow sm:p-7">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-coral" aria-hidden="true" />
            <p className="text-sm font-black uppercase text-lagoon">Package inspiration</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {spotlightPackages.map((pkg) => (
              <a
                key={pkg.id}
                href={`/planner?destination=${encodeURIComponent(pkg.destination)}&departureAirport=AMS`}
                className="grid grid-cols-[96px_1fr] gap-4 rounded-lg bg-cloud p-3 transition hover:bg-mint"
              >
                <div className="relative h-24 overflow-hidden rounded-lg bg-mint">
                  <Image
                    src={pkg.imageUrl}
                    alt={`${pkg.title} preview`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-coral">{pkg.destination}</p>
                  <h3 className="mt-1 text-base font-black text-ink">{pkg.title}</h3>
                  <p className="mt-2 text-sm font-bold text-slate-600">
                    {formatCurrency(pkg.pricePerPerson, pkg.currency)} pp - {pkg.hotel.rating.toFixed(1)} rated hotel
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
