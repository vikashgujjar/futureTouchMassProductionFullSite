"use client";

import { useState } from "react";
import { Minus, Plus, Sparkles } from "lucide-react";

const types = [
  { id: "regular", n: "Regular clean", base: 899, perRoom: 250 },
  { id: "deep", n: "Deep clean", base: 2499, perRoom: 650 },
  { id: "move", n: "Move-in / out", base: 3499, perRoom: 800 },
];
const extras = [
  { id: "fridge", n: "Inside fridge", pr: 349 },
  { id: "oven", n: "Inside oven", pr: 399 },
  { id: "balcony", n: "Balcony", pr: 299 },
  { id: "sofa", n: "Sofa shampoo (3-seater)", pr: 899 },
];
const fmt = (n: number) => "₹" + n.toLocaleString("en-IN");

function Counter({ label, v, set }: { label: string; v: number; set: (n: number) => void }) {
  return (
  <div className="flex items-center justify-between rounded-2xl bg-[#f2fbff] px-4 py-3">
    <span className="font-medium text-[#03324a]">{label}</span>
    <span className="flex items-center gap-3">
      <button type="button" aria-label={`Fewer ${label}`} onClick={() => set(Math.max(1, v - 1))} className="grid size-8 place-items-center rounded-full bg-white text-[#03324a] shadow-sm hover:bg-[#00b4d8] hover:text-white"><Minus className="size-4" aria-hidden /></button>
      <span className="w-5 text-center text-lg font-semibold text-[#03324a]" aria-live="polite">{v}</span>
      <button type="button" aria-label={`More ${label}`} onClick={() => set(Math.min(6, v + 1))} className="grid size-8 place-items-center rounded-full bg-white text-[#03324a] shadow-sm hover:bg-[#00b4d8] hover:text-white"><Plus className="size-4" aria-hidden /></button>
    </span>
  </div>
  );
}

/** Instant cleaning quote for SparkleClean (home-service-01). */
export function CleanQuote() {
  const [type, setType] = useState("deep");
  const [bed, setBed] = useState(2);
  const [bath, setBath] = useState(2);
  const [ex, setEx] = useState<string[]>(["fridge"]);

  const t = types.find((x) => x.id === type)!;
  const rooms = bed + bath;
  const extrasTotal = extras.filter((e) => ex.includes(e.id)).reduce((a, b) => a + b.pr, 0);
  const total = t.base + rooms * t.perRoom + extrasTotal;
  const hours = Math.max(2, Math.round((rooms * (type === "regular" ? 0.6 : 1.4) + ex.length * 0.5) * 2) / 2);
  const crew = type === "regular" ? 1 : rooms > 4 ? 3 : 2;

  return (
    <div className="rounded-[2rem] bg-white p-5 font-poppins shadow-[0_30px_80px_rgba(3,50,74,0.15)] md:p-7">
      <p className="flex items-center gap-2 text-sm font-semibold text-[#00b4d8]"><Sparkles className="size-4" aria-hidden /> Instant quote</p>
      <div className="mt-4 grid grid-cols-3 gap-2" role="group" aria-label="Cleaning type">
        {types.map((x) => (
          <button key={x.id} type="button" aria-pressed={type === x.id} onClick={() => setType(x.id)} className={`rounded-2xl px-2 py-3 text-xs font-semibold sm:text-sm ${type === x.id ? "bg-[#03324a] text-white" : "bg-[#f2fbff] text-[#03324a] hover:bg-[#d6f3fb]"}`}>
            {x.n}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-2">
        <Counter label="Bedrooms" v={bed} set={setBed} />
        <Counter label="Bathrooms" v={bath} set={setBath} />
      </div>
      <fieldset className="mt-4">
        <legend className="text-sm font-semibold text-[#03324a]">Add-ons</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {extras.map((e) => {
            const on = ex.includes(e.id);
            return (
              <button key={e.id} type="button" aria-pressed={on} onClick={() => setEx((x) => (on ? x.filter((y) => y !== e.id) : [...x, e.id]))} className={`rounded-full border-2 px-3 py-1.5 text-xs font-medium ${on ? "border-[#00b4d8] bg-[#00b4d8] text-white" : "border-[#03324a]/10 text-[#03324a] hover:border-[#00b4d8]"}`}>
                {e.n} +{fmt(e.pr)}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-5 flex items-end justify-between rounded-2xl bg-[#03324a] p-5 text-white" aria-live="polite">
        <div>
          <p className="text-xs text-white/60">{crew} cleaner{crew > 1 ? "s" : ""} · about {hours} hrs</p>
          <p className="text-3xl font-bold">{fmt(total)}</p>
        </div>
        <a href="#book" className="rounded-full bg-[#00b4d8] px-5 py-3 text-sm font-semibold hover:bg-white hover:text-[#03324a]">Book this</a>
      </div>
      <p className="mt-2 text-center text-xs text-[#03324a]/50">All supplies included · 100% re-clean guarantee</p>
    </div>
  );
}
