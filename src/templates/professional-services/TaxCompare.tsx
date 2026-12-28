"use client";

import { useState } from "react";

type Slab = [number, number]; // [upper limit, rate]
const NEW: Slab[] = [[400000, 0], [800000, 0.05], [1200000, 0.1], [1600000, 0.15], [2000000, 0.2], [2400000, 0.25], [Infinity, 0.3]];
const OLD: Slab[] = [[250000, 0], [500000, 0.05], [1000000, 0.2], [Infinity, 0.3]];

function slabTax(income: number, slabs: Slab[]) {
  let tax = 0;
  let prev = 0;
  for (const [limit, rate] of slabs) {
    if (income <= prev) break;
    tax += (Math.min(income, limit) - prev) * rate;
    prev = limit;
  }
  return tax;
}

/** Old vs new regime comparison (FY 2025-26, resident individual below 60) for Verma Tax Advisory (professional-06). Indicative: ignores surcharge and marginal relief. */
export function TaxCompare() {
  const [salary, setSalary] = useState(1800000);
  const [ded80c, setDed80c] = useState(150000);
  const [hra, setHra] = useState(120000);
  const [other, setOther] = useState(50000);

  const newTaxable = Math.max(0, salary - 75000);
  let newTax = slabTax(newTaxable, NEW);
  if (newTaxable <= 1200000) newTax = 0;
  const oldTaxable = Math.max(0, salary - 50000 - Math.min(ded80c, 150000) - hra - other);
  let oldTax = slabTax(oldTaxable, OLD);
  if (oldTaxable <= 500000) oldTax = 0;
  newTax *= 1.04;
  oldTax *= 1.04;
  const better = newTax <= oldTax ? "new" : "old";
  const saving = Math.abs(newTax - oldTax);
  const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

  const field = (label: string, v: number, set: (n: number) => void, max: number, step: number) => (
    <label className="block">
      <span className="flex justify-between text-sm text-[#0b1a33]/70"><span>{label}</span><span className="font-semibold text-[#0b1a33] tabular-nums">{inr(v)}</span></span>
      <input type="range" min={0} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-2 w-full accent-[#1d4ed8]" />
    </label>
  );

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-white font-rubik shadow-[0_20px_60px_rgba(11,26,51,0.12)] md:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
      <div className="space-y-6 p-6 md:p-8">
        {field("Gross salary (annual)", salary, setSalary, 5000000, 50000)}
        {field("80C investments (max ₹1.5 L)", ded80c, setDed80c, 150000, 10000)}
        {field("HRA exemption", hra, setHra, 600000, 10000)}
        {field("Other deductions (80D, home loan interest…)", other, setOther, 400000, 10000)}
      </div>
      <div className="flex flex-col justify-between gap-6 bg-[#0b1a33] p-6 text-white md:p-8" aria-live="polite">
        <div className="grid grid-cols-2 gap-4">
          {([["New regime", newTax, "new"], ["Old regime", oldTax, "old"]] as const).map(([l, v, k]) => (
            <div key={k} className={`rounded-2xl p-4 ${better === k ? "bg-[#1d4ed8]" : "bg-white/5"}`}>
              <p className="text-xs text-white/70">{l}</p>
              <p className="mt-1 font-lora text-2xl font-semibold tabular-nums" data-testid={`tax-${k}`}>{inr(v)}</p>
              {better === k && <p className="mt-1 text-xs font-medium text-white">✓ Lower tax</p>}
            </div>
          ))}
        </div>
        <div>
          <p className="font-lora text-xl">
            {saving < 1 ? "Both regimes cost the same." : <>The <strong data-testid="better">{better}</strong> regime saves you <strong className="text-[#93b4ff]">{inr(saving)}</strong> a year.</>}
          </p>
          <p className="mt-2 text-xs text-white/50">FY 2025-26 slabs incl. 4% cess; standard deduction ₹75,000 (new) / ₹50,000 (old). Indicative only — surcharge and marginal relief not applied.</p>
          <a href="#consult" className="mt-5 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b1a33] hover:bg-[#93b4ff]">Have a CA check my return</a>
        </div>
      </div>
    </div>
  );
}
