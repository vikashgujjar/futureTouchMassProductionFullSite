"use client";

import { useMemo, useState } from "react";
import { Search, Plus, Check, Home, Clock } from "lucide-react";

const tests = [
  { code: "CBC01", n: "Complete Blood Count (CBC)", cat: "Blood", tat: "6 hrs", fast: false, pr: 349 },
  { code: "LFT02", n: "Liver Function Test", cat: "Blood", tat: "12 hrs", fast: true, pr: 649 },
  { code: "KFT03", n: "Kidney Function Test", cat: "Blood", tat: "12 hrs", fast: false, pr: 599 },
  { code: "LIP04", n: "Lipid Profile", cat: "Heart", tat: "12 hrs", fast: true, pr: 549 },
  { code: "HBA05", n: "HbA1c (3-month sugar)", cat: "Diabetes", tat: "6 hrs", fast: false, pr: 449 },
  { code: "FBS06", n: "Fasting Blood Sugar", cat: "Diabetes", tat: "4 hrs", fast: true, pr: 99 },
  { code: "THY07", n: "Thyroid Profile (T3, T4, TSH)", cat: "Hormones", tat: "12 hrs", fast: false, pr: 499 },
  { code: "VTD08", n: "Vitamin D (25-OH)", cat: "Vitamins", tat: "24 hrs", fast: false, pr: 1199 },
  { code: "VB12", n: "Vitamin B12", cat: "Vitamins", tat: "24 hrs", fast: false, pr: 899 },
  { code: "URN10", n: "Urine Routine & Microscopy", cat: "Urine", tat: "6 hrs", fast: false, pr: 199 },
  { code: "CRP11", n: "C-Reactive Protein (CRP)", cat: "Infection", tat: "8 hrs", fast: false, pr: 549 },
  { code: "DEN12", n: "Dengue NS1 Antigen", cat: "Infection", tat: "8 hrs", fast: false, pr: 799 },
  { code: "TRP13", n: "Troponin I (cardiac)", cat: "Heart", tat: "2 hrs", fast: false, pr: 1299 },
  { code: "PKG14", n: "Full Body Checkup — 72 tests", cat: "Packages", tat: "24 hrs", fast: true, pr: 1999 },
];
const cats = ["All", ...Array.from(new Set(tests.map((t) => t.cat)))];
const fmt = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Searchable test catalogue with a cart for PathLab Diagnostics (clinic-02). */
export function TestFinder() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState<string[]>([]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    return tests.filter((t) => (cat === "All" || t.cat === cat) && (!s || t.n.toLowerCase().includes(s) || t.code.toLowerCase().includes(s)));
  }, [q, cat]);
  const picked = tests.filter((t) => cart.includes(t.code));
  const total = picked.reduce((a, b) => a + b.pr, 0);
  const homeFee = total > 0 && total < 999 ? 150 : 0;
  const toggle = (c: string) => setCart((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]));

  return (
    <div className="grid gap-6 font-plex-sans lg:grid-cols-[1.6fr_1fr]">
      <div className="rounded-lg border border-[#0a1a3a]/10 bg-white p-5 md:p-6">
        <label className="relative block">
          <span className="sr-only">Search tests</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-[#0a1a3a]/40" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search 1,200+ tests — try “thyroid”, “sugar” or LIP04"
            className="w-full rounded-md border-2 border-[#0a1a3a]/10 bg-[#f5f8ff] py-3.5 pr-4 pl-12 text-[#0a1a3a] outline-none placeholder:text-[#0a1a3a]/40 focus:border-[#1554e5]"
          />
        </label>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${cat === c ? "bg-[#1554e5] text-white" : "bg-[#f5f8ff] text-[#0a1a3a]/70 hover:text-[#0a1a3a]"}`}>
              {c}
            </button>
          ))}
        </div>
        <p className="mt-4 font-plex-mono text-xs text-[#0a1a3a]/50" aria-live="polite">{results.length} result{results.length === 1 ? "" : "s"}</p>
        <ul className="mt-2 max-h-[420px] divide-y divide-[#0a1a3a]/8 overflow-y-auto">
          {results.map((t) => {
            const on = cart.includes(t.code);
            return (
              <li key={t.code} className="flex items-center gap-4 py-3.5">
                <span className="hidden w-16 shrink-0 font-plex-mono text-xs text-[#1554e5] sm:block">{t.code}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-[#0a1a3a]">{t.n}</p>
                  <p className="flex flex-wrap gap-x-3 text-xs text-[#0a1a3a]/55">
                    <span className="flex items-center gap-1"><Clock className="size-3" aria-hidden /> Report in {t.tat}</span>
                    {t.fast && <span className="text-[#c2410c]">10–12 hr fasting</span>}
                  </p>
                </div>
                <span className="font-plex-mono text-sm font-medium text-[#0a1a3a]">{fmt(t.pr)}</span>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`${on ? "Remove" : "Add"} ${t.n}`}
                  onClick={() => toggle(t.code)}
                  className={`grid size-9 shrink-0 place-items-center rounded-md border-2 transition ${on ? "border-[#1554e5] bg-[#1554e5] text-white" : "border-[#0a1a3a]/15 text-[#0a1a3a] hover:border-[#1554e5]"}`}
                >
                  {on ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                </button>
              </li>
            );
          })}
          {!results.length && <li className="py-8 text-center text-sm text-[#0a1a3a]/55">No test matches “{q}”. Call us — we run 1,200+ tests.</li>}
        </ul>
      </div>
      <aside className="self-start rounded-lg bg-[#0a1a3a] p-6 text-white lg:sticky lg:top-24" aria-live="polite">
        <p className="font-plex-mono text-xs tracking-wider text-white/50 uppercase">Your tests ({picked.length})</p>
        <ul className="mt-4 space-y-2 text-sm">
          {picked.length ? picked.map((t) => (
            <li key={t.code} className="flex justify-between gap-3"><span className="text-white/80">{t.n}</span><span className="font-plex-mono">{fmt(t.pr)}</span></li>
          )) : <li className="text-white/50">Add tests from the list to book a home collection.</li>}
        </ul>
        {picked.length > 0 && (
          <dl className="mt-5 space-y-1 border-t border-white/15 pt-4 font-plex-mono text-sm">
            <div className="flex justify-between text-white/60"><dt>Home collection</dt><dd>{homeFee ? fmt(homeFee) : "FREE"}</dd></div>
            <div className="flex justify-between text-lg font-medium"><dt>Total</dt><dd>{fmt(total + homeFee)}</dd></div>
          </dl>
        )}
        <a href="#book" className={`mt-6 flex items-center justify-center gap-2 rounded-md py-3.5 font-medium ${picked.length ? "bg-[#1554e5] hover:bg-white hover:text-[#0a1a3a]" : "pointer-events-none bg-white/10 text-white/40"}`} aria-disabled={!picked.length}>
          <Home className="size-4" aria-hidden /> Book home collection
        </a>
        <p className="mt-3 text-center text-xs text-white/50">Free collection on orders above ₹999</p>
      </aside>
    </div>
  );
}
