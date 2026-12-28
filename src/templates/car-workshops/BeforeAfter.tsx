"use client";

import { useId, useState, type ReactNode } from "react";

/** Draggable before/after comparison. `before` and `after` are server-rendered media. */
export function BeforeAfter({ before, after, className }: { before: ReactNode; after: ReactNode; className?: string }) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <div className={`relative overflow-hidden select-none ${className ?? ""}`}>
      <div className="absolute inset-0">{after}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {before}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_20px_rgba(95,180,255,0.9)]" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-black/60 text-xs text-white backdrop-blur">
          ◀▶
        </span>
      </div>
      <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs tracking-widest text-white uppercase">Before</span>
      <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#5fb4ff] px-3 py-1 text-xs tracking-widest text-[#050608] uppercase">After</span>
      <label htmlFor={id} className="sr-only">
        Drag to compare before and after
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(+e.target.value)}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
