"use client";

import { useState } from "react";

const classes = [
  { n: "Executive sedan", eg: "Honda City / Skoda Slavia", base: 32500 },
  { n: "Premium SUV", eg: "Toyota Fortuner / MG Gloster", base: 61800 },
  { n: "Pool hatchback", eg: "Maruti Baleno / Tata Altroz", base: 21900 },
  { n: "Electric sedan", eg: "BYD Seal / Hyundai Ioniq 5", base: 54200 },
];
const terms = [24, 36, 48];

/** Fleet lease calculator for FleetLease Corporate (car-rental-09). Prices are per vehicle per month, ex-GST. */
export function LeaseCalculator() {
  const [cls, setCls] = useState(0);
  const [qty, setQty] = useState(10);
  const [term, setTerm] = useState(36);
  const [km, setKm] = useState(2000);

  const termFactor = term === 24 ? 1.08 : term === 48 ? 0.94 : 1;
  const kmFactor = 1 + (km - 1500) / 10000;
  const volume = qty >= 50 ? 0.88 : qty >= 20 ? 0.93 : qty >= 10 ? 0.97 : 1;
  const per = Math.round(classes[cls].base * termFactor * kmFactor * volume);
  const monthly = per * qty;
  const fmt = (n: number) => "₹" + n.toLocaleString("en-IN");

  return (
    <div className="grid overflow-hidden rounded-xl border border-[#0b1b33]/10 bg-white font-plex-sans lg:grid-cols-[1.3fr_1fr]">
      <div className="space-y-7 p-6 md:p-8">
        <fieldset>
          <legend className="text-xs font-semibold tracking-wider text-[#0b1b33]/60 uppercase">Vehicle class</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {classes.map((c, i) => (
              <label key={c.n} className={`cursor-pointer rounded-lg border p-3 transition ${cls === i ? "border-[#0a3d91] bg-[#f3f7fb] ring-1 ring-[#0a3d91]" : "border-[#0b1b33]/15 hover:border-[#0a3d91]/50"}`}>
                <input type="radio" name="cls" className="sr-only" checked={cls === i} onChange={() => setCls(i)} />
                <span className="block font-semibold text-[#0b1b33]">{c.n}</span>
                <span className="block text-xs text-[#0b1b33]/55">{c.eg}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="flex justify-between text-xs font-semibold tracking-wider text-[#0b1b33]/60 uppercase">Fleet size <span className="text-sm text-[#0b1b33]">{qty} vehicles</span></span>
          <input type="range" min={1} max={100} value={qty} onChange={(e) => setQty(+e.target.value)} className="mt-2 w-full accent-[#0a3d91]" />
        </label>
        <fieldset>
          <legend className="text-xs font-semibold tracking-wider text-[#0b1b33]/60 uppercase">Term</legend>
          <div className="mt-2 inline-flex rounded-lg border border-[#0b1b33]/15 p-1">
            {terms.map((t) => (
              <button key={t} type="button" aria-pressed={term === t} onClick={() => setTerm(t)} className={`rounded-md px-5 py-2 text-sm font-semibold ${term === t ? "bg-[#0a3d91] text-white" : "text-[#0b1b33]/70 hover:text-[#0b1b33]"}`}>
                {t} mo
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="flex justify-between text-xs font-semibold tracking-wider text-[#0b1b33]/60 uppercase">Monthly km per vehicle <span className="text-sm text-[#0b1b33]">{km.toLocaleString("en-IN")} km</span></span>
          <input type="range" min={1000} max={5000} step={250} value={km} onChange={(e) => setKm(+e.target.value)} className="mt-2 w-full accent-[#0a3d91]" />
        </label>
      </div>
      <div className="flex flex-col justify-between bg-[#0b1b33] p-6 text-white md:p-8" aria-live="polite">
        <div>
          <p className="text-xs tracking-wider text-white/60 uppercase">Estimated monthly rental</p>
          <p className="mt-2 text-4xl font-bold md:text-5xl">{fmt(monthly)}</p>
          <p className="mt-1 text-sm text-white/60">{fmt(per)} per vehicle · ex-GST</p>
          <ul className="mt-8 space-y-2 text-sm text-white/80">
            <li>✓ Insurance, servicing &amp; tyres included</li>
            <li>✓ Replacement vehicle within 4 hours</li>
            <li>✓ Single monthly GST invoice</li>
            {volume < 1 && <li className="text-[#7cc4ff]">✓ Volume discount applied ({Math.round((1 - volume) * 100)}%)</li>}
          </ul>
        </div>
        <a href="#proposal" className="mt-8 block rounded-lg bg-[#7cc4ff] py-3.5 text-center font-semibold text-[#0b1b33] hover:bg-white">Get a formal proposal</a>
      </div>
    </div>
  );
}
