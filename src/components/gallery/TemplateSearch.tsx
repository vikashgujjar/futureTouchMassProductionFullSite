"use client";

import { Search, X } from "lucide-react";

export function TemplateSearch({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative w-full md:max-w-sm">
      <label htmlFor="template-search" className="sr-only">
        Search templates
      </label>
      <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-mist" aria-hidden />
      <input
        id="template-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by business, style, mood…"
        className="w-full rounded-full border border-white/15 bg-ink-2 py-3 pr-10 pl-11 text-sm text-bone placeholder:text-mist focus:border-signal focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute top-1/2 right-3 grid size-6 -translate-y-1/2 place-items-center rounded-full text-mist hover:text-bone"
          aria-label="Clear search"
        >
          <X className="size-4" aria-hidden />
        </button>
      )}
    </div>
  );
}
