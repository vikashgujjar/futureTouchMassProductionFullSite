"use client";

import { useState } from "react";

const sections = ["Listening", "Reading", "Writing", "Speaking"] as const;
const bands = Array.from({ length: 19 }, (_, i) => i * 0.5); // 0 – 9

/** IELTS overall rounds the mean to the nearest half band; .25 rounds up to .5 and .75 up to the next whole band. */
export function overallBand(scores: number[]) {
  const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
  const whole = Math.floor(mean);
  const frac = mean - whole;
  if (frac < 0.25) return whole;
  if (frac < 0.75) return whole + 0.5;
  return whole + 1;
}

const targets = [
  ["Most UK master's programmes", 6.5],
  ["Top-100 universities", 7],
  ["Australia — 'Proficient' English", 7],
  ["UK nursing (NMC)", 7],
] as const;

/** IELTS band calculator with goal check, for Elevate IELTS & Careers (academy-10). */
export function BandCalc() {
  const [s, setS] = useState<number[]>([7, 6.5, 6, 6.5]);
  const overall = overallBand(s);
  const set = (i: number, v: number) => setS((arr) => arr.map((x, k) => (k === i ? v : x)));

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-[2rem] bg-white font-sora shadow-[0_30px_80px_rgba(23,15,58,0.15)] md:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
      <div className="grid grid-cols-2 gap-4 p-6 md:p-8">
        {sections.map((name, i) => (
          <label key={name} className="block rounded-2xl bg-[#f8f6ff] p-4">
            <span className="text-sm text-[#170f3a]/60">{name}</span>
            <select value={s[i]} onChange={(e) => set(i, Number(e.target.value))} className="mt-1 block w-full bg-transparent text-3xl font-semibold text-[#170f3a] focus:outline-none" aria-label={`${name} band`}>
              {bands.map((b) => <option key={b} value={b}>{b.toFixed(1)}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="flex flex-col justify-between gap-6 bg-[#170f3a] p-6 text-white md:p-8" aria-live="polite">
        <div>
          <p className="text-sm text-white/60">Overall band</p>
          <p className="font-newsreader text-8xl leading-none" data-testid="overall">{overall.toFixed(1)}</p>
          <p className="mt-2 text-xs text-white/50">Mean {(s.reduce((a, b) => a + b, 0) / 4).toFixed(3)} → rounded to nearest half band. Goals assume no section more than 0.5 below target; always check your programme&apos;s exact rule.</p>
        </div>
        <ul className="space-y-2 text-sm">
          {targets.map(([t, need]) => {
            const ok = overall >= need && Math.min(...s) >= need - 0.5;
            return (
              <li key={t} className="flex items-center justify-between gap-3">
                <span className="text-white/75">{t}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${ok ? "bg-[#34d399] text-[#170f3a]" : "bg-white/10 text-white/70"}`}>{ok ? "On track" : `Need ${need.toFixed(1)}`}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
