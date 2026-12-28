"use client";

import { useCallback, useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { Photo as PhotoData } from "@/types/template";

export type LightboxItem = { photo: PhotoData; title: string; series: string; span?: string };

/** Masonry-style grid that opens a keyboard-navigable lightbox, for Frame & Light (professional-05). */
export function Lightbox({ items }: { items: LightboxItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  const cur = open === null ? null : items[open];
  return (
    <>
      <div className="grid auto-rows-[220px] grid-cols-2 gap-2 md:auto-rows-[260px] md:grid-cols-4">
        {items.map((it, i) => (
          <button key={it.title} type="button" onClick={() => setOpen(i)} className={`group relative overflow-hidden bg-[#1a1a1a] text-left ${it.span ?? ""}`} aria-label={`Open ${it.title}`}>
            <Photo photo={it.photo} sizes="(min-width:768px) 25vw, 50vw" className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" frameClassName="absolute inset-0" />
            <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 p-4 font-inter-tight text-sm text-[#f2f2f2] transition group-hover:translate-y-0 group-focus-visible:translate-y-0">
              {it.title} <span className="text-[#7a7a7a]">/ {it.series}</span>
            </span>
          </button>
        ))}
      </div>
      {cur && (
        <div role="dialog" aria-modal="true" aria-label={cur.title} className="fixed inset-0 z-50 flex flex-col bg-black/95 p-4 md:p-10" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between font-inter-tight text-sm text-[#f2f2f2]">
            <p data-testid="lb-title">{cur.title} <span className="text-[#7a7a7a]">/ {cur.series} · {open! + 1} of {items.length}</span></p>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="grid size-10 place-items-center hover:text-white"><X className="size-6" aria-hidden /></button>
          </div>
          <div className="relative mt-4 flex-1" onClick={(e) => e.stopPropagation()}>
            <Photo photo={cur.photo} sizes="100vw" className="object-contain" frameClassName="absolute inset-0" />
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute top-1/2 left-0 grid size-12 -translate-y-1/2 place-items-center bg-black/50 text-white hover:bg-white hover:text-black"><ChevronLeft className="size-6" aria-hidden /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute top-1/2 right-0 grid size-12 -translate-y-1/2 place-items-center bg-black/50 text-white hover:bg-white hover:text-black"><ChevronRight className="size-6" aria-hidden /></button>
          </div>
        </div>
      )}
    </>
  );
}
