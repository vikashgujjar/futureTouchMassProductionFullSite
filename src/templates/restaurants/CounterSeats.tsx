"use client";

import { useState } from "react";

const slots = ["18:00", "19:00", "20:00", "21:00", "22:00", "23:00"];
// Deterministic "already booked" seats per slot so the demo looks lived-in.
const taken: Record<string, number[]> = { "18:00": [2, 7], "19:00": [1, 3, 4, 9, 10], "20:00": [1, 2, 3, 5, 6, 8, 11], "21:00": [4, 5, 12], "22:00": [9], "23:00": [] };

/** Counter-seat picker for Kōji Ramen Bar (restaurant-04): 12 stools, pick a slot and seats. */
export function CounterSeats() {
  const [slot, setSlot] = useState("21:00");
  const [seats, setSeats] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const toggle = (n: number) => setSeats((s) => (s.includes(n) ? s.filter((x) => x !== n) : s.length < 4 ? [...s, n] : s));

  if (done)
    return (
      <div className="border border-[#ff3b30] p-8 text-center" role="status">
        <p className="font-six-caps text-6xl text-[#ff3b30]">予約済み · Booked</p>
        <p className="mt-3 font-space-grotesk text-[#f2f2f2]/80">
          Seat{seats.length > 1 ? "s" : ""} {seats.join(", ")} at {slot} tonight. We hold seats for 10 minutes.
        </p>
        <button type="button" onClick={() => { setDone(false); setSeats([]); }} className="mt-6 font-space-grotesk text-sm text-[#ff3b30] underline">Book another</button>
      </div>
    );

  return (
    <div className="font-space-grotesk text-[#f2f2f2]">
      <p className="text-xs tracking-[0.3em] text-[#f2f2f2]/50 uppercase">1 · Pick a time tonight</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {slots.map((s) => (
          <button key={s} type="button" aria-pressed={slot === s} onClick={() => { setSlot(s); setSeats([]); }} className={`border px-4 py-2 text-sm ${slot === s ? "border-[#ff3b30] bg-[#ff3b30] text-[#0b0b0d]" : "border-white/20 hover:border-[#ff3b30]"}`}>
            {s}
          </button>
        ))}
      </div>
      <p className="mt-8 text-xs tracking-[0.3em] text-[#f2f2f2]/50 uppercase">2 · Choose up to 4 stools at the counter</p>
      <div className="mt-4 rounded-t-3xl border-t-8 border-[#3a2a20] bg-[#1a1512] px-4 pt-6 pb-2" aria-hidden>
        <p className="text-center text-xs tracking-[0.4em] text-[#f2f2f2]/40 uppercase">— Open kitchen —</p>
      </div>
      <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-12">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => {
          const busy = taken[slot].includes(n);
          const on = seats.includes(n);
          return (
            <button
              key={n}
              type="button"
              disabled={busy}
              aria-pressed={on}
              aria-label={`Stool ${n}${busy ? " (taken)" : ""}`}
              onClick={() => toggle(n)}
              className={`grid aspect-square place-items-center rounded-full border-2 text-sm font-bold transition ${busy ? "cursor-not-allowed border-white/10 text-white/20" : on ? "border-[#ff3b30] bg-[#ff3b30] text-[#0b0b0d] shadow-[0_0_16px_#ff3b30]" : "border-white/30 hover:border-[#ff3b30]"}`}
            >
              {n}
            </button>
          );
        })}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#f2f2f2]/60">{seats.length ? `${seats.length} stool${seats.length > 1 ? "s" : ""} · ${slot}` : "No stools selected"}</p>
        <button type="button" disabled={!seats.length} onClick={() => setDone(true)} className="bg-[#ff3b30] px-8 py-3 font-bold text-[#0b0b0d] uppercase disabled:opacity-30">
          Hold my seats
        </button>
      </div>
    </div>
  );
}
