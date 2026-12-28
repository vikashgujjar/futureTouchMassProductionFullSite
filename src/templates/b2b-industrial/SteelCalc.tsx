"use client";

import { useState } from "react";

type Kind = "plate" | "bar" | "pipe";

const kinds: { id: Kind; label: string; rate: number; fields: [string, string, number][] }[] = [
  { id: "plate", label: "MS Plate", rate: 62, fields: [["len", "Length (mm)", 2500], ["wid", "Width (mm)", 1250], ["thk", "Thickness (mm)", 10]] },
  { id: "bar", label: "Round / TMT bar", rate: 58, fields: [["dia", "Diameter (mm)", 16], ["len", "Length (m)", 12]] },
  { id: "pipe", label: "MS Pipe", rate: 68, fields: [["od", "Outer dia (mm)", 60.3], ["thk", "Wall (mm)", 3.6], ["len", "Length (m)", 6]] },
];

/** Steel weight & cost estimator for Bharat Steel Traders (b2b-02). Density 7.85 g/cc. */
export function SteelCalc() {
  const [kind, setKind] = useState<Kind>("plate");
  const [vals, setVals] = useState<Record<string, number>>(() =>
    Object.fromEntries(kinds.flatMap((k) => k.fields.map(([n, , d]) => [`${k.id}.${n}`, d]))),
  );
  const [qty, setQty] = useState(10);
  const k = kinds.find((x) => x.id === kind)!;
  const v = (n: string) => vals[`${kind}.${n}`] || 0;

  let each = 0;
  if (kind === "plate") each = (v("len") / 1000) * (v("wid") / 1000) * (v("thk") / 1000) * 7850;
  if (kind === "bar") each = ((v("dia") * v("dia")) / 162.2) * v("len");
  if (kind === "pipe") each = (v("od") - v("thk")) * v("thk") * 0.02466 * v("len");
  const total = each * qty;
  const cost = total * k.rate * 1.18;
  const fmt = (n: number, d = 1) => n.toLocaleString("en-IN", { maximumFractionDigits: d, minimumFractionDigits: d });

  return (
    <div className="grid grid-cols-1 border-4 border-[#ffcc00] bg-[#0d0d0d] font-inter-tight md:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Product">
          {kinds.map((x) => (
            <button key={x.id} type="button" aria-pressed={kind === x.id} onClick={() => setKind(x.id)} className={`px-4 py-2 font-anton text-lg tracking-wide uppercase ${kind === x.id ? "bg-[#ffcc00] text-[#0d0d0d]" : "border border-[#e9e9e9]/25 text-[#e9e9e9] hover:border-[#ffcc00]"}`}>
              {x.label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {k.fields.map(([n, label]) => (
            <label key={n} className="block text-sm text-[#e9e9e9]/70">
              {label}
              <input type="number" min={0} step="any" value={v(n)} onChange={(e) => setVals((s) => ({ ...s, [`${kind}.${n}`]: Number(e.target.value) }))} className="mt-1 w-full border border-[#e9e9e9]/25 bg-[#1a1a1a] px-3 py-2.5 font-mono text-lg text-white focus:border-[#ffcc00] focus:outline-none" />
            </label>
          ))}
          <label className="block text-sm text-[#e9e9e9]/70">
            Quantity (pieces)
            <input type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(0, Number(e.target.value)))} className="mt-1 w-full border border-[#e9e9e9]/25 bg-[#1a1a1a] px-3 py-2.5 font-mono text-lg text-white focus:border-[#ffcc00] focus:outline-none" />
          </label>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-6 bg-[#ffcc00] p-6 text-[#0d0d0d] md:p-8" aria-live="polite">
        <div>
          <p className="text-sm font-semibold uppercase">Weight per piece</p>
          <p className="font-anton text-4xl" data-testid="each">{fmt(each, 2)} kg</p>
          <p className="mt-4 text-sm font-semibold uppercase">Total weight</p>
          <p className="font-anton text-6xl" data-testid="total">{total >= 1000 ? `${fmt(total / 1000, 3)} t` : `${fmt(total)} kg`}</p>
        </div>
        <div className="border-t-2 border-[#0d0d0d] pt-4">
          <p className="text-sm font-semibold uppercase">Indicative cost @ ₹{k.rate}/kg + 18% GST</p>
          <p className="font-anton text-4xl" data-testid="cost">₹{Math.round(cost).toLocaleString("en-IN")}</p>
          <a href="#enquiry" className="mt-4 inline-block bg-[#0d0d0d] px-5 py-3 font-anton tracking-wide text-[#ffcc00] uppercase hover:bg-white hover:text-[#0d0d0d]">Get firm price</a>
        </div>
      </div>
    </div>
  );
}
