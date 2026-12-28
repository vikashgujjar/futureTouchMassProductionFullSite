"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const families: { name: string; swatches: [string, string][] }[] = [
  { name: "Warm", swatches: [["Terracotta Dusk", "#c8664a"], ["Marigold", "#f2a541"], ["Rose Clay", "#d98c8c"], ["Peach Sorbet", "#f7c6a3"]] },
  { name: "Cool", swatches: [["Monsoon Blue", "#3d6b8f"], ["Sea Glass", "#8fc1b5"], ["Lavender Haze", "#b7a8d6"], ["Arctic Mist", "#dfe9ef"]] },
  { name: "Earthy", swatches: [["Olive Grove", "#7a8450"], ["Sandstone", "#d7c3a3"], ["Clay Brown", "#8a5a44"], ["Sage Leaf", "#a9b89a"]] },
  { name: "Neutral", swatches: [["Chalk White", "#f4f1ea"], ["Greige", "#bdb5a6"], ["Charcoal", "#3b3b3f"], ["Linen", "#e8dfd0"]] },
];

/** Interactive swatch wall that repaints a room preview for PaintPerfect (home-service-09). */
export function SwatchWall() {
  const [fam, setFam] = useState(0);
  const [pick, setPick] = useState<[string, string]>(families[0].swatches[0]);

  return (
    <div className="grid grid-cols-1 gap-8 font-figtree lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Colour family">
          {families.map((f, i) => (
            <button key={f.name} type="button" aria-pressed={fam === i} onClick={() => setFam(i)} className={`rounded-full px-4 py-2 text-sm font-semibold ${fam === i ? "bg-[#1a1a2e] text-white" : "bg-white text-[#1a1a2e] hover:bg-[#1a1a2e]/5"}`}>
              {f.name}
            </button>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Colours">
          {families[fam].swatches.map(([n, hex]) => {
            const on = pick[1] === hex;
            return (
              <button key={hex} type="button" role="radio" aria-checked={on} onClick={() => setPick([n, hex])} className={`overflow-hidden rounded-2xl bg-white text-left shadow-sm transition hover:-translate-y-1 ${on ? "ring-4 ring-[#1a1a2e]" : ""}`}>
                <span className="relative block h-24" style={{ background: hex }}>
                  {on && <Check className="absolute top-3 right-3 size-5 rounded-full bg-white p-0.5 text-[#1a1a2e]" aria-hidden />}
                </span>
                <span className="block p-3">
                  <span className="block font-syne font-bold text-[#1a1a2e]">{n}</span>
                  <span className="font-mono text-xs text-[#1a1a2e]/50 uppercase">{hex}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="relative overflow-hidden rounded-[2rem] shadow-xl" aria-live="polite">
        <div className="relative aspect-[4/3] transition-colors duration-700" style={{ background: pick[1] }}>
          {/* Stylised living room drawn in SVG so the wall colour can change live. */}
          <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" aria-label={`Living room preview painted ${pick[0]}`} role="img">
            <rect x="0" y="230" width="400" height="70" fill="#b98a5e" />
            <rect x="0" y="226" width="400" height="6" fill="#f4f1ea" />
            <rect x="250" y="40" width="90" height="120" fill="#f4f1ea" opacity="0.9" />
            <rect x="256" y="46" width="78" height="108" fill="#cfe6f2" />
            <line x1="295" y1="46" x2="295" y2="154" stroke="#f4f1ea" strokeWidth="4" />
            <rect x="60" y="70" width="70" height="50" fill="#f4f1ea" />
            <rect x="66" y="76" width="58" height="38" fill="#e9b872" />
            <rect x="40" y="170" width="170" height="55" rx="10" fill="#2f3e46" />
            <rect x="30" y="160" width="30" height="65" rx="8" fill="#354f52" />
            <rect x="190" y="160" width="30" height="65" rx="8" fill="#354f52" />
            <rect x="55" y="150" width="60" height="30" rx="8" fill="#52796f" />
            <rect x="120" y="150" width="60" height="30" rx="8" fill="#52796f" />
            <ellipse cx="320" cy="225" rx="18" ry="5" fill="#000" opacity="0.15" />
            <rect x="308" y="190" width="24" height="35" rx="4" fill="#d9d2c5" />
            <path d="M320 190 C300 150 310 130 320 120 C330 130 340 150 320 190Z" fill="#4a7c59" />
          </svg>
        </div>
        <div className="flex items-center justify-between bg-white px-5 py-4">
          <div>
            <p className="font-syne text-xl font-bold text-[#1a1a2e]">{pick[0]}</p>
            <p className="font-mono text-xs text-[#1a1a2e]/50 uppercase">{pick[1]} · Low-VOC, washable matte</p>
          </div>
          <a href="#quote" className="rounded-full bg-[#ef476f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1a1a2e]">Use this colour</a>
        </div>
      </div>
    </div>
  );
}
