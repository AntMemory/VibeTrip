"use client";

import { useState } from "react";
import { ChevronDown, Globe2, Heart, MapPin, Menu, X } from "lucide-react";

interface SiteNavProps {
  compact?: boolean;
}

export function SiteNav({ compact = false }: SiteNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = [
    { label: "How it works", href: "/planner" },
    { label: "Destinations", href: "/#destinations" },
    { label: "Inspiration", href: "/#packages" },
    { label: "Packages", href: "/#packages" }
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-sky-100/80 bg-white/92 px-4 py-3 shadow-sm backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
        <a href="/" className="flex items-center gap-3 text-ink">
          <span className="relative flex h-10 w-10 items-center justify-center">
            <MapPin className="h-10 w-10 fill-lagoon text-lagoon" aria-hidden="true" />
            <Heart className="absolute top-2 h-4 w-4 fill-white text-white" aria-hidden="true" />
          </span>
          <span className="text-xl font-black sm:text-2xl">VibeTrip</span>
        </a>

        <nav className="hidden items-center gap-9 text-sm font-black text-ink lg:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="transition hover:text-coral">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-ink lg:hidden"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
          <a
            href="/planner"
            className="hidden items-center gap-2 text-sm font-black text-ink transition hover:text-coral sm:flex"
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            Saved
          </a>
          <button
            type="button"
            className="hidden min-h-10 items-center gap-2 rounded-full px-3 text-sm font-black text-ink transition hover:bg-sky-50 md:flex"
            aria-label="Currency selector"
          >
            <Globe2 className="h-5 w-5" aria-hidden="true" />
            USD
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>
          <a
            href="/planner"
            className="flex min-h-11 items-center rounded-lg bg-coral px-4 text-sm font-black text-white shadow-lg shadow-coral/25 transition hover:bg-[#ee4f4f] sm:px-5"
          >
            {compact ? "Plan" : "Plan your trip"}
          </a>
        </div>
      </div>
      {mobileOpen ? (
        <nav className="mx-auto mt-3 grid max-w-7xl gap-2 rounded-lg border border-sky-100 bg-white p-2 text-sm font-black text-ink shadow-glow lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-lg px-3 py-3 transition hover:bg-cloud hover:text-coral"
            >
              {item.label}
            </a>
          ))}
          <a href="/planner" className="rounded-lg px-3 py-3 transition hover:bg-cloud hover:text-coral">
            Saved
          </a>
        </nav>
      ) : null}
    </header>
  );
}
