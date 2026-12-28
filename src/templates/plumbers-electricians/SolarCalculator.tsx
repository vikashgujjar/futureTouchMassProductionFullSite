"use client";

import { useId, useState } from "react";

/** Interactive rooftop-solar estimator for BrightSpark Solar (Plumber08). */
export function SolarCalculator() {
  const [bill, setBill] = useState(4500);
  const [roof, setRoof] = useState(600);
  const billId = useId();
  const roofId = useId();

  const tariff = 8.5; // ₹ per unit
  const units = bill / tariff; // monthly kWh
  const needKw = units / 120; // ~120 kWh per kW per month in Gujarat
  const roofKw = roof / 100; // ~100 sq ft per kW
  const kw = Math.max(1, Math.min(needKw, roofKw, 10));
  const sizeKw = Math.round(kw * 2) / 2;
  const cost = sizeKw * 58000;
  const subsidy = sizeKw <= 2 ? sizeKw * 30000 : Math.min(78000, 60000 + (sizeKw - 2) * 18000);
  const net = cost - subsidy;
  const monthlySave = Math.min(bill, sizeKw * 120 * tariff);
  const payback = net / (monthlySave * 12);
  const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

  return (
    <div className="grid gap-8 rounded-[2rem] bg-white p-6 shadow-xl shadow-[#ff8a00]/10 md:grid-cols-2 md:p-10">
      <div className="space-y-8">
        <div>
          <label htmlFor={billId} className="flex justify-between font-semibold text-[#173b2b]">
            Monthly electricity bill <span className="text-[#ff8a00]">{fmt(bill)}</span>
          </label>
          <input id={billId} type="range" min={1000} max={20000} step={250} value={bill} onChange={(e) => setBill(+e.target.value)} className="mt-4 w-full accent-[#ff8a00]" />
        </div>
        <div>
          <label htmlFor={roofId} className="flex justify-between font-semibold text-[#173b2b]">
            Shadow-free roof area <span className="text-[#ff8a00]">{roof} sq ft</span>
          </label>
          <input id={roofId} type="range" min={100} max={1500} step={50} value={roof} onChange={(e) => setRoof(+e.target.value)} className="mt-4 w-full accent-[#ff8a00]" />
        </div>
        <p className="text-sm text-[#173b2b]/60">Estimates use a ₹{tariff}/unit tariff, 120 units/kW/month generation and PM Surya Ghar subsidy slabs. Your survey confirms exact figures.</p>
      </div>
      <dl className="grid grid-cols-2 gap-3" aria-live="polite">
        {[
          ["System size", `${sizeKw} kW`],
          ["Monthly saving", fmt(monthlySave)],
          ["Net cost after subsidy", fmt(net)],
          ["Payback", `${payback.toFixed(1)} yrs`],
        ].map(([k, v], i) => (
          <div key={k} className={`rounded-2xl p-5 ${i === 1 ? "bg-[#ff8a00] text-white" : "bg-[#fff6e8] text-[#173b2b]"}`}>
            <dt className="text-xs font-medium opacity-75">{k}</dt>
            <dd className="mt-2 text-2xl font-bold md:text-3xl">{v}</dd>
          </div>
        ))}
        <div className="col-span-2 rounded-2xl bg-[#173b2b] p-5 text-white">
          <dt className="text-xs opacity-75">25-year savings</dt>
          <dd className="mt-1 text-3xl font-bold">{fmt(monthlySave * 12 * 25 * 0.9 - net)}</dd>
        </div>
      </dl>
    </div>
  );
}
