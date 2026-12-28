"use client";

import { useState, type FormEvent } from "react";
import { Search, Truck, PackageCheck, Warehouse, MapPin, CircleCheck } from "lucide-react";

type Shipment = { from: string; to: string; mode: string; eta: string; at: number; steps: [string, string][] };

const data: Record<string, Shipment> = {
  "FL-48213": {
    from: "Bhiwandi, MH", to: "Gurugram, HR", mode: "FTL · 32 ft MXL · MH04 KT 6612", eta: "Fri, 14:00", at: 2,
    steps: [["Picked up — Bhiwandi hub", "Tue 09:40"], ["Departed — NH48", "Tue 11:15"], ["In transit — near Udaipur", "Wed 18:05"], ["Arriving — Gurugram DC", "Fri 14:00 est."], ["Delivered", "—"]],
  },
  "FL-51907": {
    from: "Chennai Port", to: "Bengaluru, KA", mode: "Container · 40 ft HC · MSKU 7731942", eta: "Delivered", at: 4,
    steps: [["Customs cleared — Chennai", "Mon 08:20"], ["Loaded on trailer", "Mon 12:05"], ["In transit — Krishnagiri", "Mon 19:30"], ["Reached Hoskote DC", "Tue 05:10"], ["Delivered · POD signed by R. Kumar", "Tue 10:42"]],
  },
  "FL-60344": {
    from: "Ludhiana, PB", to: "Kolkata, WB", mode: "LTL · 6 pallets · 2.4 t", eta: "Mon, 18:00", at: 1,
    steps: [["Picked up — Focal Point", "Thu 16:00"], ["At Delhi cross-dock", "Fri 07:30"], ["Linehaul to Kolkata", "—"], ["Out for delivery", "—"], ["Delivered", "—"]],
  },
};
const icons = [PackageCheck, Truck, Truck, Warehouse, CircleCheck];

/** Shipment tracker for FreightLink Logistics (b2b-06). Demo consignments are listed under the input. */
export function ShipmentTracker() {
  const [q, setQ] = useState("FL-48213");
  const [id, setId] = useState<string | null>("FL-48213");
  const s = id ? data[id] : undefined;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setId(q.trim().toUpperCase());
  };
  return (
    <div className="bg-white font-inter-tight text-[#0b1c33] shadow-2xl">
      <form onSubmit={submit} className="flex gap-2 border-b border-[#0b1c33]/10 p-4">
        <label htmlFor="awb" className="sr-only">Consignment number</label>
        <input id="awb" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. FL-48213" className="min-w-0 flex-1 border border-[#0b1c33]/20 px-4 py-3 font-mono uppercase focus:border-[#ff7a00] focus:outline-none" />
        <button type="submit" className="flex items-center gap-2 bg-[#ff7a00] px-5 font-barlow-condensed text-lg font-bold tracking-wide text-white uppercase hover:bg-[#0b1c33]"><Search className="size-4" aria-hidden /> Track</button>
      </form>
      <div className="flex flex-wrap gap-2 px-4 pt-3 text-xs text-[#0b1c33]/60">
        Try:
        {Object.keys(data).map((k) => (
          <button key={k} type="button" onClick={() => { setQ(k); setId(k); }} className="font-mono text-[#ff7a00] underline-offset-2 hover:underline">{k}</button>
        ))}
      </div>
      <div className="p-5" aria-live="polite">
        {s ? (
          <>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[#0b1c33]/50">{id}</p>
                <p className="flex items-center gap-2 font-barlow-condensed text-2xl font-bold uppercase"><MapPin className="size-5 text-[#ff7a00]" aria-hidden />{s.from} → {s.to}</p>
                <p className="text-sm text-[#0b1c33]/60">{s.mode}</p>
              </div>
              <p className="bg-[#eef3f9] px-3 py-2 text-sm font-semibold">ETA: <span className="text-[#ff7a00]" data-testid="eta">{s.eta}</span></p>
            </div>
            <ol className="mt-5 space-y-0">
              {s.steps.map(([t, time], i) => {
                const Icon = icons[i];
                const done = i <= s.at;
                return (
                  <li key={t} className="relative flex gap-4 pb-5 last:pb-0">
                    {i < s.steps.length - 1 && <span className={`absolute top-8 left-4 h-[calc(100%-2rem)] w-0.5 ${i < s.at ? "bg-[#ff7a00]" : "bg-[#0b1c33]/15"}`} aria-hidden />}
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full ${i === s.at ? "bg-[#ff7a00] text-white ring-4 ring-[#ff7a00]/25" : done ? "bg-[#0b1c33] text-white" : "bg-[#eef3f9] text-[#0b1c33]/35"}`}><Icon className="size-4" aria-hidden /></span>
                    <div className={done ? "" : "opacity-45"}>
                      <p className="font-semibold">{t}</p>
                      <p className="font-mono text-xs text-[#0b1c33]/55">{time}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </>
        ) : (
          <p className="py-6 text-center text-[#0b1c33]/70">No consignment found for <span className="font-mono font-semibold">{id}</span>. Check the number on your LR copy, or call 1800 309 4400.</p>
        )}
      </div>
    </div>
  );
}
