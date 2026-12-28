"use client";

import { useMemo, useState } from "react";

const widths = [155, 165, 175, 185, 195, 205, 215, 225, 235];
const profiles = [50, 55, 60, 65, 70];
const rims = [13, 14, 15, 16, 17, 18];
const brands = [
  { b: "MRF", m: "ZLX", f: 1, tag: "Best seller" },
  { b: "Apollo", m: "Alnac 4G", f: 1.06, tag: "Quiet ride" },
  { b: "Bridgestone", m: "Turanza T005", f: 1.32, tag: "Premium" },
  { b: "CEAT", m: "SecuraDrive", f: 0.97, tag: "Value" },
  { b: "Michelin", m: "Primacy 4 ST", f: 1.45, tag: "Long life" },
];

/** Tyre-size finder for Highway Tyres (auto-workshop-07): pick a size, see fitting prices. */
export function TyreFinder() {
  const [w, setW] = useState(185);
  const [p, setP] = useState(65);
  const [r, setR] = useState(15);
  const results = useMemo(() => {
    const base = 1800 + (w - 150) * 38 + (r - 13) * 650 - (p - 50) * 22;
    return brands.map((x) => ({ ...x, price: Math.round((base * x.f) / 50) * 50 }));
  }, [w, p, r]);

  const sel = "w-full rounded-none border-2 border-[#0b3d91] bg-white px-4 py-3 font-oswald text-2xl text-[#0b3d91]";
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="bg-[#0b3d91] p-6 text-white lg:col-span-4">
        <p className="font-oswald text-2xl uppercase">Find your size</p>
        <p className="mt-1 text-sm text-white/70">Check the sidewall — e.g. 185/65 R15</p>
        <div className="mt-6 space-y-4">
          <label className="block text-xs tracking-widest uppercase">
            Width
            <select value={w} onChange={(e) => setW(+e.target.value)} className={`mt-1 ${sel}`}>
              {widths.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="block text-xs tracking-widest uppercase">
            Profile
            <select value={p} onChange={(e) => setP(+e.target.value)} className={`mt-1 ${sel}`}>
              {profiles.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="block text-xs tracking-widest uppercase">
            Rim (inches)
            <select value={r} onChange={(e) => setR(+e.target.value)} className={`mt-1 ${sel}`}>
              {rims.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="mt-6 bg-[#ffc727] px-4 py-3 text-center font-oswald text-3xl text-[#0b3d91]">
          {w}/{p} R{r}
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8" aria-live="polite">
        {results.map((x) => (
          <li key={x.b} className="flex flex-col justify-between border-2 border-[#0b3d91]/15 bg-white p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-oswald text-2xl text-[#0b3d91] uppercase">{x.b}</p>
                <p className="text-sm text-[#0b3d91]/60">
                  {x.m} · {w}/{p} R{r}
                </p>
              </div>
              <span className="bg-[#ffc727] px-2 py-1 text-xs font-semibold text-[#0b3d91]">{x.tag}</span>
            </div>
            <div className="mt-6 flex items-end justify-between">
              <p className="font-oswald text-3xl text-[#0b3d91]">
                ₹{x.price.toLocaleString("en-IN")}
                <span className="ml-1 font-rubik text-xs text-[#0b3d91]/50">/ tyre fitted</span>
              </p>
              <a href="#book" className="bg-[#0b3d91] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ffc727] hover:text-[#0b3d91]">
                Book fitting
              </a>
            </div>
          </li>
        ))}
        <li className="flex items-center bg-[#ffc727]/30 p-5 text-sm text-[#0b3d91]">
          Prices include fitting, nitrogen fill, valve and computerised balancing. Free 3D alignment check with a set of four.
        </li>
      </ul>
    </div>
  );
}
