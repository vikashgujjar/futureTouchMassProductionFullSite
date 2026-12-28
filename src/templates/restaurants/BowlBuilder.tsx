"use client";

import { useState } from "react";
import { Check } from "lucide-react";

type Item = { n: string; kcal: number; p: number; price: number };
const steps: { title: string; max: number; items: Item[] }[] = [
  {
    title: "1. Pick a base",
    max: 1,
    items: [
      { n: "Brown rice", kcal: 215, p: 5, price: 0 },
      { n: "Quinoa", kcal: 180, p: 7, price: 40 },
      { n: "Baby spinach & kale", kcal: 35, p: 3, price: 0 },
      { n: "Millet pulao", kcal: 190, p: 6, price: 30 },
    ],
  },
  {
    title: "2. Add a protein",
    max: 1,
    items: [
      { n: "Grilled paneer", kcal: 260, p: 18, price: 80 },
      { n: "Tandoori chicken", kcal: 220, p: 31, price: 110 },
      { n: "Chilli tofu", kcal: 180, p: 16, price: 70 },
      { n: "Chickpea falafel", kcal: 240, p: 10, price: 60 },
    ],
  },
  {
    title: "3. Toppings (up to 4)",
    max: 4,
    items: [
      { n: "Roasted sweet potato", kcal: 90, p: 2, price: 30 },
      { n: "Pickled onion", kcal: 15, p: 0, price: 15 },
      { n: "Avocado", kcal: 120, p: 1, price: 60 },
      { n: "Edamame", kcal: 95, p: 9, price: 40 },
      { n: "Charred corn", kcal: 70, p: 2, price: 20 },
      { n: "Toasted seeds", kcal: 110, p: 5, price: 25 },
    ],
  },
  {
    title: "4. Dressing",
    max: 1,
    items: [
      { n: "Mint-coriander yoghurt", kcal: 45, p: 2, price: 0 },
      { n: "Sesame-ginger", kcal: 80, p: 1, price: 0 },
      { n: "Lemon tahini", kcal: 95, p: 3, price: 0 },
    ],
  },
];
const BASE = 249;

/** Interactive build-your-bowl for Green Bowl Kitchen (restaurant-06). */
export function BowlBuilder() {
  const [picked, setPicked] = useState<string[][]>([["Brown rice"], ["Grilled paneer"], ["Avocado", "Pickled onion"], ["Lemon tahini"]]);
  const toggle = (s: number, n: string) =>
    setPicked((prev) => {
      const next = prev.map((x) => [...x]);
      const cur = next[s];
      if (cur.includes(n)) next[s] = cur.filter((x) => x !== n);
      else if (steps[s].max === 1) next[s] = [n];
      else if (cur.length < steps[s].max) cur.push(n);
      return next;
    });
  const all = steps.flatMap((s, i) => s.items.filter((it) => picked[i].includes(it.n)));
  const kcal = all.reduce((a, b) => a + b.kcal, 0);
  const protein = all.reduce((a, b) => a + b.p, 0);
  const price = BASE + all.reduce((a, b) => a + b.price, 0);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-8">
        {steps.map((s, i) => (
          <fieldset key={s.title}>
            <legend className="font-bricolage text-xl font-bold text-[#14301c]">{s.title}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.items.map((it) => {
                const on = picked[i].includes(it.n);
                return (
                  <button
                    key={it.n}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(i, it.n)}
                    className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 font-figtree text-sm font-semibold transition ${on ? "border-[#2e9e49] bg-[#2e9e49] text-white" : "border-[#14301c]/15 bg-white text-[#14301c] hover:border-[#2e9e49]"}`}
                  >
                    {on && <Check className="size-4" aria-hidden />}
                    {it.n}
                    {it.price > 0 && <span className={on ? "text-white/80" : "text-[#14301c]/50"}>+₹{it.price}</span>}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <aside className="self-start rounded-3xl bg-[#14301c] p-6 text-white lg:sticky lg:top-24 lg:col-span-4" aria-live="polite">
        <p className="font-bricolage text-2xl font-bold">Your bowl</p>
        <ul className="mt-4 space-y-1 font-figtree text-sm text-white/80">
          {all.length ? all.map((it) => <li key={it.n}>• {it.n}</li>) : <li>Pick something tasty →</li>}
        </ul>
        <dl className="mt-6 grid grid-cols-3 gap-2 text-center font-figtree">
          <div className="rounded-2xl bg-white/10 p-3"><dt className="text-xs text-white/60">kcal</dt><dd className="font-bricolage text-2xl font-bold">{kcal}</dd></div>
          <div className="rounded-2xl bg-white/10 p-3"><dt className="text-xs text-white/60">protein</dt><dd className="font-bricolage text-2xl font-bold">{protein}g</dd></div>
          <div className="rounded-2xl bg-[#2e9e49] p-3"><dt className="text-xs text-white/80">price</dt><dd className="font-bricolage text-2xl font-bold">₹{price}</dd></div>
        </dl>
        <a href="#order" className="mt-6 block rounded-full bg-white py-3 text-center font-figtree font-bold text-[#14301c] hover:bg-[#d9f5d0]">Order this bowl</a>
      </aside>
    </div>
  );
}
