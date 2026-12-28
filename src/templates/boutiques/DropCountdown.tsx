"use client";

import { useEffect, useState } from "react";

/** Live countdown to the next weekly drop (Saturdays 18:00 IST) for Thread & Theory. */
function nextDrop(now: number) {
  const ist = new Date(now + 5.5 * 3600_000);
  const day = ist.getUTCDay();
  const target = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate(), 18, 0, 0));
  let add = (6 - day + 7) % 7;
  if (add === 0 && ist.getTime() >= target.getTime()) add = 7;
  return target.getTime() + add * 86_400_000 - 5.5 * 3600_000;
}

export function DropCountdown({ className }: { className?: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(nextDrop(Date.now()) - Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  const parts =
    left === null
      ? ["--", "--", "--", "--"]
      : [86_400_000, 3_600_000, 60_000, 1000].map((u, i, a) => {
          const v = i === 0 ? Math.floor(left / u) : Math.floor((left % a[i - 1]) / u);
          return String(v).padStart(2, "0");
        });

  return (
    <div className={className} role="timer" aria-live="off" aria-label="Time until next drop">
      <div className="grid grid-cols-4 border-4 border-[#0a0a0a]">
        {["Days", "Hrs", "Min", "Sec"].map((l, i) => (
          <div key={l} className={`p-3 text-center md:p-5 ${i < 3 ? "border-r-4 border-[#0a0a0a]" : ""} ${i === 3 ? "bg-[#ff4d00]" : "bg-white"}`}>
            <p className="font-archivo-black text-4xl tabular-nums md:text-7xl">{parts[i]}</p>
            <p className="font-space-grotesk text-xs font-bold tracking-widest uppercase">{l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
