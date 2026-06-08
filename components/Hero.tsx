import { DestinationForm } from "@/components/DestinationForm";
import { DestinationShowcase } from "@/components/DestinationShowcase";
import { SiteNav } from "@/components/SiteNav";

export function Hero() {
  const highlights = [
    ["2 min", "quiz"],
    ["20", "mock packages"],
    ["10", "destinations"]
  ];

  return (
    <main className="min-h-screen bg-cloud">
      <SiteNav />
      <section className="vibetrip-hero flex min-h-[calc(100vh-128px)] items-center px-4 pb-24 pt-14 text-ink sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl text-center">
          <p className="mx-auto mb-5 inline-flex rounded-full border border-white/80 bg-white/78 px-5 py-2 text-sm font-black text-ink shadow-sm backdrop-blur">
            Flights + hotels, matched to your mood
          </p>
          <h1 className="hero-title mx-auto max-w-5xl text-5xl font-black leading-[1.02] text-ink sm:text-7xl lg:text-8xl">
            Find the holiday package that matches your vibe.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg font-semibold leading-8 text-[#526590] sm:text-xl">
            Answer a few quick questions and get a personalized shortlist of flights + hotels.
          </p>
          <DestinationForm />
          <div className="mx-auto mt-7 grid max-w-xl grid-cols-3 gap-2 rounded-lg border border-white/80 bg-white/70 p-2 shadow-sm backdrop-blur">
            {highlights.map(([value, label]) => (
              <div key={label} className="rounded-lg bg-white/72 px-3 py-3">
                <p className="text-lg font-black text-ink sm:text-2xl">{value}</p>
                <p className="text-xs font-black uppercase text-[#6b789b]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DestinationShowcase />
    </main>
  );
}
