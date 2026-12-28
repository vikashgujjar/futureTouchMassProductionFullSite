"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, LayoutGrid, Rows3 } from "lucide-react";
import { useEffect, useState } from "react";

type Props = {
  title: string;
  position: string;
  categoryName: string;
  categoryHref: string;
  prevHref: string;
  nextHref: string;
  prevLabel: string;
  nextLabel: string;
  /** The full website made from this landing page, when there is one. */
  websiteHref?: string;
};

/**
 * Floating preview toolbar shown on every template page: previous / next
 * template, back to category and back to the library. Collapsible, and
 * navigable with Alt + ← / → keys.
 */
export function PreviewBar({ title, position, categoryName, categoryHref, prevHref, nextHref, prevLabel, nextLabel, websiteHref }: Props) {
  const [open, setOpen] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey) return;
      if (e.key === "ArrowLeft") router.push(prevHref);
      if (e.key === "ArrowRight") router.push(nextHref);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, prevHref, nextHref]);

  const btn =
    "grid size-9 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white focus-visible:outline-white";

  return (
    <div className="preview-bar pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex justify-center px-3 font-[family-name:var(--f-inter-tight)]">
        {open ? (
          <nav
            key="bar"
            aria-label="Template preview"
            className="ui-rise pointer-events-auto flex max-w-full items-center gap-1 rounded-full border border-white/15 bg-[#0c0c0d]/90 p-1.5 text-sm text-white shadow-2xl shadow-black/40 backdrop-blur-xl"
          >
            <Link href="/" className={btn} aria-label="Back to template library" title="Template library">
              <LayoutGrid className="size-4" aria-hidden />
            </Link>
            <Link href={categoryHref} className={btn} aria-label={`Back to ${categoryName} templates`} title={`Back to ${categoryName}`}>
              <Rows3 className="size-4" aria-hidden />
            </Link>
            <span className="mx-1 h-5 w-px bg-white/15" aria-hidden />
            <Link href={prevHref} className={btn} aria-label={`Previous template: ${prevLabel}`} title={`Previous: ${prevLabel}`}>
              <ArrowLeft className="size-4" aria-hidden />
            </Link>
            <div className="min-w-0 px-2 text-center leading-tight">
              <p className="max-w-[44vw] truncate font-medium sm:max-w-[260px]">{title}</p>
              <p className="text-[11px] text-white/55">
                {categoryName} · {position}
              </p>
            </div>
            <Link href={nextHref} className={btn} aria-label={`Next template: ${nextLabel}`} title={`Next: ${nextLabel}`}>
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            {websiteHref && (
              <Link
                href={websiteHref}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#d9ff3f] px-3.5 text-xs font-semibold whitespace-nowrap text-[#0c0c0d] transition hover:bg-white"
              >
                Full website <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            )}
            <span className="mx-1 h-5 w-px bg-white/15" aria-hidden />
            <button type="button" onClick={() => setOpen(false)} className={btn} aria-label="Hide preview toolbar">
              <ChevronDown className="size-4" aria-hidden />
            </button>
          </nav>
        ) : (
          <button
            key="pill"
            type="button"
            onClick={() => setOpen(true)}
            className="ui-rise pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0c0c0d]/90 px-4 py-2 text-xs text-white backdrop-blur-xl"
            aria-label="Show preview toolbar"
          >
            <ChevronUp className="size-3.5" aria-hidden /> Preview controls
          </button>
        )}
    </div>
  );
}