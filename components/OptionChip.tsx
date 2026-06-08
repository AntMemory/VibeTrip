"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface OptionChipProps {
  label: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
  className?: string;
}

export function OptionChip({ label, description, selected, onClick, className }: OptionChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "min-h-12 rounded-lg border px-4 py-3 text-left shadow-sm transition",
        selected
          ? "border-lagoon bg-mint text-ink shadow-glow"
          : "border-sky-100 bg-white text-slate-700 hover:border-lagoon/45 hover:bg-cloud",
        className
      )}
    >
      <span className="flex items-start gap-2">
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current/25">
          {selected ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
        </span>
        <span>
          <span className="block text-sm font-black">{label}</span>
          {description ? <span className="mt-1 block text-xs leading-5 text-slate-500">{description}</span> : null}
        </span>
      </span>
    </button>
  );
}
