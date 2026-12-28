import Link from "next/link";
import { categories } from "@/data/categories";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-bone">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-20 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="font-display text-5xl leading-[0.95] italic md:text-6xl">
            Websites with a<br />point of view.
          </p>
          <p className="mt-6 max-w-sm text-sm text-mist">
            120 individually art-directed landing pages for the independent businesses that keep a city running. Built
            with Next.js, React Server Components and real photography.
          </p>
        </div>
        <nav aria-label="Industries" className="md:col-span-7">
          <p className="mb-5 text-xs tracking-[0.2em] text-mist uppercase">Industries</p>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="text-bone/80 transition hover:text-signal">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-3 border-t border-white/10 px-5 py-6 text-xs text-mist sm:flex-row md:px-10">
        <p>© {2026} Atelier 120 — Template library.</p>
        <p>Photography via Unsplash / Pexels under their free licences. All businesses are fictional.</p>
      </div>
      <p
        aria-hidden
        className="pointer-events-none -mb-[0.22em] select-none px-3 text-center font-display text-[24vw] leading-none text-white/[0.04] italic"
      >
        Atelier
      </p>
    </footer>
  );
}
