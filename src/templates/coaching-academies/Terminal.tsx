"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

type Line = { kind: "in" | "out"; body: ReactNode };

const g = (s: string) => <span className="text-[#39ff88]">{s}</span>;
const c = (s: string) => <span className="text-[#7dd3fc]">{s}</span>;
const y = (s: string) => <span className="text-[#fde68a]">{s}</span>;

const commands: Record<string, () => ReactNode> = {
  help: () => (
    <>
      Available commands:{"\n"}
      {"  "}{g("curriculum")}  16-week syllabus{"\n"}
      {"  "}{g("schedule")}    batch timings{"\n"}
      {"  "}{g("fees")}        pricing & ISA{"\n"}
      {"  "}{g("outcomes")}    placement stats{"\n"}
      {"  "}{g("apply")}       jump to the application{"\n"}
      {"  "}{g("clear")}       clear the screen
    </>
  ),
  curriculum: () => (
    <>
      {c("wk 01-04")}  HTML, CSS, JavaScript, Git{"\n"}
      {c("wk 05-08")}  TypeScript, React, Next.js{"\n"}
      {c("wk 09-12")}  Node, Postgres, REST & auth{"\n"}
      {c("wk 13-16")}  Capstone with a real client + interview prep
    </>
  ),
  schedule: () => (
    <>
      {y("Full-time")}  Mon–Fri 10:00–18:00 IST · next cohort 6 Jul{"\n"}
      {y("Part-time")}  Tue/Thu 19:30–22:00 + Sat 10:00–14:00 · 32 weeks
    </>
  ),
  fees: () => (
    <>
      Upfront: {g("₹1,49,000")} (incl. GST){"\n"}
      ISA:     {g("₹0")} now, 12% of salary for 24 months once you earn ≥ ₹6 LPA{"\n"}
      EMI:     from ₹8,277/mo · scholarships for women in tech
    </>
  ),
  outcomes: () => (
    <>
      Cohorts graduated: {g("27")}{"\n"}
      Placed within 180 days: {g("89%")}{"\n"}
      Median starting CTC: {g("₹9.2 LPA")}
    </>
  ),
};

/** A fake shell the visitor can type into. Built for CodeCraft Bootcamp (academy-02). */
export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", body: <>Welcome to {g("codecraft")} v4.2 — type {g("help")} to begin.</> },
  ]);
  const [value, setValue] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") { setLines([]); return; }
    if (cmd === "apply") {
      document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
    }
    const out = cmd === "apply" ? <>Opening application form… {g("✓")}</> : commands[cmd]?.() ?? <>command not found: {cmd}. Try {g("help")}.</>;
    setLines((l) => [...l, { kind: "in", body: raw }, { kind: "out", body: out }]);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(value);
    setValue("");
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#39ff88]/25 bg-[#050806] font-jetbrains text-sm shadow-[0_0_60px_#39ff8822]">
      <div className="flex items-center gap-2 border-b border-[#39ff88]/15 px-4 py-2.5">
        <span className="size-3 rounded-full bg-[#ff5f57]" /><span className="size-3 rounded-full bg-[#febc2e]" /><span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-[#e6f4ea]/40">~/codecraft — zsh</span>
      </div>
      <div className="h-72 overflow-y-auto p-4 text-[#e6f4ea]/85" aria-live="polite" data-testid="term">
        {lines.map((l, i) => (
          <pre key={i} className="mb-2 font-jetbrains whitespace-pre-wrap">{l.kind === "in" ? <><span className="text-[#39ff88]">➜</span> <span className="text-[#7dd3fc]">~</span> {l.body}</> : l.body}</pre>
        ))}
        <form onSubmit={submit} className="flex items-center gap-2">
          <span className="text-[#39ff88]">➜</span><span className="text-[#7dd3fc]">~</span>
          <label htmlFor="term-input" className="sr-only">Terminal command</label>
          <input id="term-input" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent text-[#e6f4ea] caret-[#39ff88] outline-none" placeholder="type help" />
        </form>
        <div ref={endRef} />
      </div>
      <div className="flex flex-wrap gap-2 border-t border-[#39ff88]/15 px-4 py-2.5">
        {["help", "curriculum", "fees", "outcomes"].map((k) => (
          <button key={k} type="button" onClick={() => run(k)} className="rounded border border-[#39ff88]/30 px-2 py-1 text-xs text-[#39ff88] hover:bg-[#39ff88] hover:text-[#050806]">{k}</button>
        ))}
      </div>
    </div>
  );
}
