"use client";

import { useState } from "react";
import { Check, X, RotateCcw } from "lucide-react";

const qs: { q: string; options: string[]; a: number }[] = [
  { q: "« Bonjour, je ___ Priya. »", options: ["suis", "m'appelle", "ai"], a: 1 },
  { q: "« Nous ___ au cinéma hier soir. »", options: ["allons", "sommes allés", "irons"], a: 1 },
  { q: "« Si j'avais le temps, je ___ le français tous les jours. »", options: ["étudierais", "étudierai", "étudie"], a: 0 },
  { q: "« C'est le livre ___ je t'ai parlé. »", options: ["que", "dont", "où"], a: 1 },
  { q: "« Il faut que tu ___ ce dossier avant lundi. »", options: ["finis", "finisses", "finiras"], a: 1 },
  { q: "« Bien qu'il ___ tard, elle a continué à travailler. »", options: ["était", "soit", "fût"], a: 1 },
];
const levels = [
  { min: 0, code: "A1", name: "Beginner", course: "French A1 — 10 weeks, from 8 July" },
  { min: 2, code: "A2", name: "Elementary", course: "French A2 — 10 weeks, from 15 July" },
  { min: 3, code: "B1", name: "Intermediate", course: "French B1 — 12 weeks, from 22 July" },
  { min: 5, code: "B2", name: "Upper intermediate", course: "French B2 / DELF prep — 14 weeks, from 5 August" },
  { min: 6, code: "C1", name: "Advanced", course: "French C1 / DALF prep — small group, enquire" },
];

/** Six-question French placement check mapped to CEFR levels, for LinguaPro Institute (academy-08). */
export function PlacementQuiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= qs.length;
  const level = [...levels].reverse().find((l) => score >= l.min)!;

  const choose = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    if (k === qs[i].a) setScore((s) => s + 1);
  };
  const next = () => { setI((n) => n + 1); setPicked(null); };
  const reset = () => { setI(0); setPicked(null); setScore(0); };

  return (
    <div className="rounded-3xl bg-white p-6 font-red-hat shadow-[0_30px_70px_rgba(29,53,87,0.15)] md:p-8" aria-live="polite">
      <div className="flex items-center justify-between text-sm text-[#1d3557]/60">
        <span>French placement check</span>
        <span data-testid="progress">{done ? "Complete" : `${i + 1} / ${qs.length}`}</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#1d3557]/10"><div className="h-full rounded-full bg-[#e63946] transition-all duration-500" style={{ width: `${(Math.min(i, qs.length) / qs.length) * 100}%` }} /></div>

      {!done ? (
        <div className="mt-6">
          <p className="font-fraunces text-2xl text-[#1d3557]">{qs[i].q}</p>
          <div className="mt-5 grid gap-2">
            {qs[i].options.map((o, k) => {
              const right = picked !== null && k === qs[i].a;
              const wrong = picked === k && k !== qs[i].a;
              return (
                <button key={o} type="button" onClick={() => choose(k)} disabled={picked !== null} className={`flex items-center justify-between rounded-xl border-2 px-4 py-3 text-left font-medium transition ${right ? "border-[#2a9d8f] bg-[#2a9d8f]/10 text-[#1d3557]" : wrong ? "border-[#e63946] bg-[#e63946]/10 text-[#1d3557]" : "border-[#1d3557]/10 text-[#1d3557] hover:border-[#1d3557]/40"}`}>
                  {o}
                  {right && <Check className="size-5 text-[#2a9d8f]" aria-label="Correct" />}
                  {wrong && <X className="size-5 text-[#e63946]" aria-label="Incorrect" />}
                </button>
              );
            })}
          </div>
          <button type="button" onClick={next} disabled={picked === null} className="mt-6 w-full rounded-full bg-[#1d3557] py-3 font-semibold text-white transition hover:bg-[#e63946] disabled:opacity-30">
            {i === qs.length - 1 ? "See my level" : "Next question"}
          </button>
        </div>
      ) : (
        <div className="mt-6 text-center">
          <p className="text-sm text-[#1d3557]/60">You scored {score} / {qs.length}. Your suggested level:</p>
          <p className="mt-2 font-fraunces text-7xl text-[#e63946]" data-testid="level">{level.code}</p>
          <p className="font-semibold text-[#1d3557]">{level.name}</p>
          <p className="mt-4 rounded-2xl bg-[#f1f5fb] p-4 text-sm text-[#1d3557]">Recommended: <strong>{level.course}</strong></p>
          <div className="mt-6 flex justify-center gap-3">
            <a href="#enrol" className="rounded-full bg-[#e63946] px-6 py-3 font-semibold text-white hover:bg-[#1d3557]">Book this course</a>
            <button type="button" onClick={reset} className="flex items-center gap-2 rounded-full border-2 border-[#1d3557]/15 px-5 py-3 font-semibold text-[#1d3557]"><RotateCcw className="size-4" aria-hidden /> Retake</button>
          </div>
        </div>
      )}
    </div>
  );
}
