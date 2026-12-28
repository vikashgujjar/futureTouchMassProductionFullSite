"use client";

import { AnimatePresence, m as motion } from "motion/react";
import { useDeferredValue, useMemo, useState } from "react";
import type { CategorySlug } from "@/types/template";
import { MotionProvider } from "./MotionProvider";
import { TemplateCard, type CardData } from "./TemplateCard";
import { TemplateFilters } from "./TemplateFilters";
import { TemplateSearch } from "./TemplateSearch";

type Props = {
  templates: CardData[];
  categories: { slug: CategorySlug; label: string }[];
  /** Hide the filter row (used on category pages). */
  showFilters?: boolean;
  initialCategory?: CategorySlug | "all";
};

const PAGE = 24;

export function TemplateGrid({ templates, categories, showFilters = true, initialCategory = "all" }: Props) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategorySlug | "all">(initialCategory);
  const [limit, setLimit] = useState(PAGE);
  const q = useDeferredValue(query.trim().toLowerCase());

  const filtered = useMemo(
    () =>
      templates.filter((t) => {
        if (cat !== "all" && t.category !== cat) return false;
        if (!q) return true;
        const hay = [t.business, t.style, t.description, t.categoryName, t.fonts, ...t.tags].join(" ").toLowerCase();
        return q.split(/\s+/).every((w) => hay.includes(w));
      }),
    [templates, cat, q],
  );

  const options = [
    { slug: "all" as const, label: "All", count: templates.length },
    ...categories.map((c) => ({ slug: c.slug, label: c.label, count: templates.filter((t) => t.category === c.slug).length })),
  ];

  const visible = filtered.slice(0, limit);

  return (
    <MotionProvider>
      <div className="mb-10 flex flex-col gap-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <TemplateSearch
            value={query}
            onChange={(v) => {
              setQuery(v);
              setLimit(PAGE);
            }}
          />
          <p className="text-sm text-mist" aria-live="polite">
            Showing <span className="text-bone">{Math.min(visible.length, filtered.length)}</span> of {filtered.length} templates
          </p>
        </div>
        {showFilters && (
          <TemplateFilters
            options={options}
            active={cat}
            onChange={(v) => {
              setCat(v);
              setLimit(PAGE);
            }}
          />
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 px-6 py-24 text-center">
          <p className="font-display text-4xl text-bone">Nothing matches “{query}”.</p>
          <p className="mt-3 text-mist">Try a mood like “dark”, “minimal”, “bridal” or an industry.</p>
          <button
            type="button"
            className="mt-6 rounded-full bg-bone px-5 py-2.5 text-sm text-ink"
            onClick={() => {
              setQuery("");
              setCat("all");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <motion.ul layout className="grid gap-x-6 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((t, i) => (
              <motion.li
                key={t.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.03 }}
              >
                <TemplateCard t={t} priority={i < 3} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}

      {filtered.length > limit && (
        <div className="mt-16 flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((l) => l + PAGE)}
            className="rounded-full border border-white/20 px-8 py-4 text-sm text-bone transition hover:border-signal hover:text-signal"
          >
            Load more templates ({filtered.length - limit} remaining)
          </button>
        </div>
      )}
    </MotionProvider>
  );
}
