"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const plans = [
  { n: "Essentials", m: 799, tag: "For apartments", feats: ["2 AC services / year", "Plumbing & electrical callouts", "Pest control twice a year", "48-hr response"] },
  { n: "Complete", m: 1499, tag: "Most popular", feats: ["Everything in Essentials", "4 AC services / year", "Quarterly deep clean", "RO & chimney service", "24-hr response"] },
  { n: "Villa", m: 2799, tag: "For independent homes", feats: ["Everything in Complete", "Garden visit every month", "Water-tank cleaning", "Annual painting touch-up", "Same-day response"] },
];

/** Monthly/yearly subscription plans for TotalHome Care (home-service-10). */
export function PlanPicker() {
  const [yearly, setYearly] = useState(true);
  return (
    <div className="font-jakarta">
      <div className="mx-auto flex w-fit items-center gap-1 rounded-full bg-white p-1.5 shadow-sm" role="group" aria-label="Billing period">
        {[false, true].map((y) => (
          <button key={String(y)} type="button" aria-pressed={yearly === y} onClick={() => setYearly(y)} className={`rounded-full px-5 py-2.5 text-sm font-bold ${yearly === y ? "bg-[#4f46e5] text-white" : "text-[#1b1846]/60 hover:text-[#1b1846]"}`}>
            {y ? "Yearly · 2 months free" : "Monthly"}
          </button>
        ))}
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((p, i) => {
          const price = yearly ? Math.round((p.m * 10) / 12) : p.m;
          const hero = i === 1;
          return (
            <article key={p.n} className={`relative flex flex-col rounded-[2rem] p-8 ${hero ? "bg-[#1b1846] text-white shadow-[0_30px_60px_rgba(79,70,229,0.3)] lg:-translate-y-4" : "bg-white text-[#1b1846]"}`}>
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${hero ? "bg-[#ffb48a] text-[#1b1846]" : "bg-[#4f46e5]/10 text-[#4f46e5]"}`}>{p.tag}</span>
              <h3 className="mt-5 text-2xl font-extrabold">{p.n}</h3>
              <p className="mt-3" aria-live="polite">
                <span className="text-5xl font-extrabold">₹{price.toLocaleString("en-IN")}</span>
                <span className={hero ? "text-white/60" : "text-[#1b1846]/55"}> /month</span>
              </p>
              <p className={`mt-1 text-sm ${hero ? "text-white/60" : "text-[#1b1846]/55"}`}>{yearly ? `Billed ₹${(p.m * 10).toLocaleString("en-IN")} yearly` : "Billed monthly, cancel anytime"}</p>
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {p.feats.map((f) => (
                  <li key={f} className="flex gap-3"><Check className={`size-5 shrink-0 ${hero ? "text-[#ffb48a]" : "text-[#4f46e5]"}`} aria-hidden />{f}</li>
                ))}
              </ul>
              <a href="#join" className={`mt-8 block rounded-full py-3.5 text-center font-bold ${hero ? "bg-[#ffb48a] text-[#1b1846] hover:bg-white" : "bg-[#4f46e5] text-white hover:bg-[#1b1846]"}`}>Choose {p.n}</a>
            </article>
          );
        })}
      </div>
    </div>
  );
}
