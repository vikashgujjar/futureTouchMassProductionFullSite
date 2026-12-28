"use client";

import { useMemo, useState } from "react";
import { Search, Plus, Minus, Trash2 } from "lucide-react";

type Item = { sku: string; name: string; cat: string; unit: string; tiers: [number, number, number] };

const items: Item[] = [
  { sku: "SF-1021", name: "Safety helmet, ISI, ratchet", cat: "Safety", unit: "pc", tiers: [245, 219, 189] },
  { sku: "SF-1104", name: "Nitrile gloves, 100 pcs", cat: "Safety", unit: "box", tiers: [420, 385, 349] },
  { sku: "SF-1230", name: "Hi-vis reflective vest", cat: "Safety", unit: "pc", tiers: [139, 119, 99] },
  { sku: "PK-2010", name: "Stretch film, 23 mic, 500 mm", cat: "Packaging", unit: "roll", tiers: [690, 640, 595] },
  { sku: "PK-2055", name: "BOPP tape, 48 mm × 65 m", cat: "Packaging", unit: "roll", tiers: [42, 37, 33] },
  { sku: "PK-2102", name: "5-ply carton, 18×12×12 in", cat: "Packaging", unit: "pc", tiers: [58, 51, 46] },
  { sku: "HK-3007", name: "Floor cleaner concentrate, 5 L", cat: "Housekeeping", unit: "can", tiers: [520, 470, 430] },
  { sku: "HK-3040", name: "Garbage bags, 30×37 in, 50 pcs", cat: "Housekeeping", unit: "pack", tiers: [165, 148, 132] },
  { sku: "TL-4012", name: "Cutting disc, 4 in, 1 mm", cat: "Tools", unit: "pc", tiers: [24, 20, 17] },
  { sku: "TL-4088", name: "Allen key set, 9 pcs", cat: "Tools", unit: "set", tiers: [310, 275, 249] },
  { sku: "OF-5003", name: "A4 copier paper, 75 gsm, 500 sh", cat: "Office", unit: "ream", tiers: [285, 262, 245] },
  { sku: "OF-5031", name: "Ballpoint pens, blue, 50 pcs", cat: "Office", unit: "box", tiers: [240, 215, 195] },
];
const cats = ["All", ...Array.from(new Set(items.map((i) => i.cat)))];
const tierOf = (q: number) => (q >= 200 ? 2 : q >= 50 ? 1 : 0);
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Filterable bulk-price catalogue with a quote list, for Metro Wholesale Supplies (b2b-09). */
export function BulkCatalog() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const list = useMemo(
    () => items.filter((i) => (cat === "All" || i.cat === cat) && (i.name + i.sku).toLowerCase().includes(q.toLowerCase())),
    [cat, q],
  );
  const lines = items.filter((i) => cart[i.sku]).map((i) => ({ ...i, qty: cart[i.sku], price: i.tiers[tierOf(cart[i.sku])] }));
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const set = (sku: string, n: number) => setCart((c) => { const x = { ...c }; if (n > 0) x[sku] = n; else delete x[sku]; return x; });

  return (
    <div className="grid grid-cols-1 gap-8 font-work-sans lg:grid-cols-[1fr_340px] [&>*]:min-w-0">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`border px-3.5 py-1.5 text-sm font-semibold ${cat === c ? "border-[#d62828] bg-[#d62828] text-white" : "border-[#1b1b1b]/15 text-[#1b1b1b] hover:border-[#d62828]"}`}>{c}</button>
          ))}
          <label className="relative ml-auto w-full sm:w-56">
            <span className="sr-only">Search products</span>
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#1b1b1b]/40" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or SKU" className="w-full border border-[#1b1b1b]/15 py-2 pr-3 pl-9 text-sm focus:border-[#d62828] focus:outline-none" />
          </label>
        </div>
        <div className="mt-4 overflow-x-auto border border-[#1b1b1b]/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[#1b1b1b] text-xs tracking-wider text-white uppercase">
              <tr><th className="px-3 py-3">SKU</th><th className="px-3 py-3">Product</th><th className="px-3 py-3 text-right">1–49</th><th className="px-3 py-3 text-right">50–199</th><th className="px-3 py-3 text-right">200+</th><th className="px-3 py-3"><span className="sr-only">Add</span></th></tr>
            </thead>
            <tbody>
              {list.map((i) => (
                <tr key={i.sku} className="border-t border-[#1b1b1b]/10 even:bg-[#f6f6f6]">
                  <td className="px-3 py-3 font-mono text-xs text-[#1b1b1b]/60">{i.sku}</td>
                  <td className="px-3 py-3 font-medium text-[#1b1b1b]">{i.name}<span className="block text-xs text-[#1b1b1b]/50">{i.cat} · per {i.unit}</span></td>
                  {i.tiers.map((t, k) => <td key={k} className={`px-3 py-3 text-right tabular-nums ${k === 2 ? "font-bold text-[#d62828]" : ""}`}>{inr(t)}</td>)}
                  <td className="px-3 py-3 text-right">
                    <button type="button" onClick={() => set(i.sku, (cart[i.sku] || 0) + 50)} className="bg-[#d62828] px-3 py-1.5 text-xs font-bold whitespace-nowrap text-white hover:bg-[#1b1b1b]">+ 50</button>
                  </td>
                </tr>
              ))}
              {list.length === 0 && <tr><td colSpan={6} className="px-3 py-8 text-center text-[#1b1b1b]/60">No products match “{q}”. Ask us — we stock 4,000+ SKUs.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
      <aside className="h-fit border-2 border-[#1b1b1b] p-5 lg:sticky lg:top-24" aria-live="polite">
        <h3 className="text-lg font-bold text-[#1b1b1b]">Quote list</h3>
        {lines.length === 0 ? (
          <p className="mt-3 text-sm text-[#1b1b1b]/60">Add products to see tier pricing. Prices drop at 50 and 200 units.</p>
        ) : (
          <ul className="mt-3 divide-y divide-[#1b1b1b]/10">
            {lines.map((l) => (
              <li key={l.sku} className="py-3 text-sm">
                <p className="font-medium text-[#1b1b1b]">{l.name}</p>
                <div className="mt-1.5 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button type="button" aria-label={`Fewer ${l.name}`} onClick={() => set(l.sku, l.qty - 10)} className="grid size-7 place-items-center border border-[#1b1b1b]/20"><Minus className="size-3" aria-hidden /></button>
                    <span className="w-12 text-center tabular-nums">{l.qty}</span>
                    <button type="button" aria-label={`More ${l.name}`} onClick={() => set(l.sku, l.qty + 10)} className="grid size-7 place-items-center border border-[#1b1b1b]/20"><Plus className="size-3" aria-hidden /></button>
                    <button type="button" aria-label={`Remove ${l.name}`} onClick={() => set(l.sku, 0)} className="ml-1 text-[#1b1b1b]/40 hover:text-[#d62828]"><Trash2 className="size-4" aria-hidden /></button>
                  </div>
                  <span className="tabular-nums">{inr(l.qty * l.price)}</span>
                </div>
                <p className="text-xs text-[#1b1b1b]/50">@ {inr(l.price)} / {l.unit}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex items-baseline justify-between border-t-2 border-[#1b1b1b] pt-3">
          <span className="font-semibold">Subtotal (ex-GST)</span>
          <span className="text-2xl font-bold text-[#d62828] tabular-nums" data-testid="subtotal">{inr(total)}</span>
        </div>
        <a href="#account" className="mt-4 block bg-[#1b1b1b] py-3 text-center font-semibold text-white hover:bg-[#d62828]">Request formal quote</a>
      </aside>
    </div>
  );
}
