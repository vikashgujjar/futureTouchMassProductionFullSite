"use client";

import { useState } from "react";
import { Car, CalendarDays, Check, MapPin } from "lucide-react";

const cars = [
  { id: "hatch", n: "Hatchback", eg: "Swift, i20", day: 1499, seats: 5 },
  { id: "sedan", n: "Sedan", eg: "City, Verna", day: 2199, seats: 5 },
  { id: "suv", n: "Compact SUV", eg: "Creta, Seltos", day: 2899, seats: 5 },
  { id: "muv", n: "7-seater", eg: "Innova Crysta", day: 3699, seats: 7 },
];
const hubs = ["Indiranagar", "Koramangala", "Whitefield", "Kempegowda Airport (T1/T2)"];

/** App-style booking widget with instant pricing for CityHop (car-rental-03). */
export function InstantQuote() {
  const [car, setCar] = useState("sedan");
  const [days, setDays] = useState(3);
  const [hub, setHub] = useState(hubs[0]);
  const [ins, setIns] = useState(true);
  const [booked, setBooked] = useState(false);

  const c = cars.find((x) => x.id === car)!;
  const discount = days >= 7 ? 0.15 : days >= 3 ? 0.08 : 0;
  const base = c.day * days;
  const off = Math.round(base * discount);
  const insurance = ins ? 249 * days : 0;
  const airport = hub.startsWith("Kempegowda") ? 399 : 0;
  const total = base - off + insurance + airport;
  const fmt = (n: number) => "₹" + n.toLocaleString("en-IN");

  if (booked)
    return (
      <div className="rounded-3xl bg-white p-8 text-center font-jakarta shadow-[0_30px_80px_rgba(22,18,58,0.15)]" role="status">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#6d4aff] text-white"><Check className="size-7" aria-hidden /></span>
        <p className="mt-4 text-2xl font-extrabold text-[#16123a]">You&apos;re booked!</p>
        <p className="mt-2 text-[#16123a]/60">{c.n} · {days} day{days > 1 ? "s" : ""} · {hub}</p>
        <p className="mt-1 text-lg font-bold text-[#6d4aff]">{fmt(total)}</p>
        <button type="button" onClick={() => setBooked(false)} className="mt-6 text-sm font-semibold text-[#6d4aff] underline">Change booking</button>
      </div>
    );

  return (
    <div className="rounded-3xl bg-white p-5 font-jakarta shadow-[0_30px_80px_rgba(22,18,58,0.15)] md:p-7">
      <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#6d4aff] uppercase"><Car className="size-4" aria-hidden /> Choose a car</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {cars.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={car === x.id}
            onClick={() => setCar(x.id)}
            className={`rounded-2xl border-2 p-3 text-left transition ${car === x.id ? "border-[#6d4aff] bg-[#f6f5ff]" : "border-[#16123a]/10 hover:border-[#6d4aff]/40"}`}
          >
            <span className="block font-bold text-[#16123a]">{x.n}</span>
            <span className="block text-xs text-[#16123a]/50">{x.eg} · {x.seats} seats</span>
            <span className="mt-1 block text-sm font-bold text-[#6d4aff]">{fmt(x.day)}/day</span>
          </button>
        ))}
      </div>

      <label className="mt-5 block">
        <span className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#6d4aff] uppercase"><MapPin className="size-4" aria-hidden /> Pickup hub</span>
        <select value={hub} onChange={(e) => setHub(e.target.value)} className="mt-2 w-full rounded-xl border-2 border-[#16123a]/10 bg-[#f6f5ff] px-3 py-2.5 font-semibold text-[#16123a] outline-none focus:border-[#6d4aff]">
          {hubs.map((h) => <option key={h}>{h}</option>)}
        </select>
      </label>

      <label className="mt-5 block">
        <span className="flex items-center justify-between text-xs font-bold tracking-wider text-[#6d4aff] uppercase">
          <span className="flex items-center gap-2"><CalendarDays className="size-4" aria-hidden /> Days</span>
          <span className="text-base text-[#16123a]">{days}</span>
        </span>
        <input type="range" min={1} max={14} value={days} onChange={(e) => setDays(+e.target.value)} className="mt-2 w-full accent-[#6d4aff]" />
      </label>

      <label className="mt-4 flex items-center gap-3 text-sm font-semibold text-[#16123a]">
        <input type="checkbox" checked={ins} onChange={(e) => setIns(e.target.checked)} className="size-4 accent-[#6d4aff]" />
        Zero-excess cover (₹249/day)
      </label>

      <dl className="mt-5 space-y-1.5 border-t border-dashed border-[#16123a]/15 pt-4 text-sm text-[#16123a]/70" aria-live="polite">
        <div className="flex justify-between"><dt>{fmt(c.day)} × {days} days</dt><dd>{fmt(base)}</dd></div>
        {off > 0 && <div className="flex justify-between text-[#0b9e6a]"><dt>Long-trip discount ({discount * 100}%)</dt><dd>−{fmt(off)}</dd></div>}
        {ins && <div className="flex justify-between"><dt>Zero-excess cover</dt><dd>{fmt(insurance)}</dd></div>}
        {airport > 0 && <div className="flex justify-between"><dt>Airport delivery</dt><dd>{fmt(airport)}</dd></div>}
        <div className="flex justify-between pt-2 text-lg font-extrabold text-[#16123a]"><dt>Total</dt><dd>{fmt(total)}</dd></div>
      </dl>
      <button type="button" onClick={() => setBooked(true)} className="mt-5 w-full rounded-2xl bg-[#6d4aff] py-4 font-bold text-white hover:bg-[#16123a]">Book for {fmt(total)}</button>
      <p className="mt-2 text-center text-xs text-[#16123a]/50">Unlimited km · Free cancellation up to 24h before</p>
    </div>
  );
}
