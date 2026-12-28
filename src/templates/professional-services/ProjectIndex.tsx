"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import type { Photo as PhotoData } from "@/types/template";

export type IndexProject = { no: string; name: string; type: string; city: string; year: string; area: string; photo: PhotoData };

/** Filterable project index with hover/focus preview for Form Studio Architects (professional-02). */
export function ProjectIndex({ projects }: { projects: IndexProject[] }) {
  const types = ["All", ...Array.from(new Set(projects.map((p) => p.type)))];
  const [type, setType] = useState("All");
  const list = projects.filter((p) => type === "All" || p.type === type);
  const [active, setActive] = useState(projects[0].no);
  const shown = list.find((p) => p.no === active) ?? list[0];

  return (
    <div className="font-inter-tight">
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm" role="group" aria-label="Filter projects">
        {types.map((t) => (
          <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={`pb-1 ${type === t ? "border-b border-[#111111] text-[#111111]" : "text-[#8a8a8a] hover:text-[#111111]"}`}>
            {t} <sup className="text-[10px]">{t === "All" ? projects.length : projects.filter((p) => p.type === t).length}</sup>
          </button>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr] [&>*]:min-w-0">
        <ul className="border-t border-[#111111]">
          {list.map((p) => (
            <li key={p.no}>
              <button
                type="button"
                onMouseEnter={() => setActive(p.no)}
                onFocus={() => setActive(p.no)}
                onClick={() => setActive(p.no)}
                aria-current={shown?.no === p.no}
                className={`grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b border-[#111111]/15 py-4 text-left transition sm:grid-cols-[3rem_1fr_8rem_4rem] ${shown?.no === p.no ? "text-[#111111]" : "text-[#8a8a8a]"}`}
              >
                <span className="font-mono text-xs">{p.no}</span>
                <span className="font-syne text-xl font-semibold sm:text-2xl">{p.name}</span>
                <span className="hidden text-sm sm:block">{p.type} · {p.city}</span>
                <span className="text-right font-mono text-xs">{p.year}</span>
              </button>
            </li>
          ))}
        </ul>
        {shown && (
          <figure className="lg:sticky lg:top-24 lg:self-start" aria-live="polite">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#eaeaea]">
              <Photo key={shown.no} photo={shown.photo} sizes="(min-width:1024px) 38vw, 100vw" className="animate-[fadeIn_.5s_ease] object-cover" frameClassName="absolute inset-0" />
            </div>
            <figcaption className="mt-3 flex justify-between text-sm text-[#8a8a8a]">
              <span className="text-[#111111]" data-testid="shown">{shown.name}</span>
              <span>{shown.area} · {shown.year}</span>
            </figcaption>
          </figure>
        )}
      </div>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: scale(1.03); } to { opacity: 1; transform: none; } }`}</style>
    </div>
  );
}
