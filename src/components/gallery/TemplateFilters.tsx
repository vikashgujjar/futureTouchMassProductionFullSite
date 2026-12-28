"use client";

import { m as motion } from "motion/react";
import type { CategorySlug } from "@/types/template";
import { cn } from "@/lib/utils";

type Option = { slug: CategorySlug | "all"; label: string; count: number };

export function TemplateFilters({
  options,
  active,
  onChange,
}: {
  options: Option[];
  active: CategorySlug | "all";
  onChange: (v: CategorySlug | "all") => void;
}) {
  return (
    <div role="group" aria-label="Filter by industry" className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
      {options.map((o) => {
        const isActive = o.slug === active;
        return (
          <button
            key={o.slug}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(o.slug)}
            className={cn(
              "relative isolate shrink-0 rounded-full border px-4 py-2 text-sm whitespace-nowrap transition-colors",
              isActive ? "border-signal text-ink" : "border-white/15 text-bone/70 hover:border-white/40 hover:text-bone",
            )}
          >
            {isActive && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-signal" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
            )}
            {o.label}
            <span className={cn("ml-1.5 text-xs", isActive ? "text-ink/60" : "text-mist")}>{o.count}</span>
          </button>
        );
      })}
    </div>
  );
}
