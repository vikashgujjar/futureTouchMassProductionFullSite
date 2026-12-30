"use client";

import type { ReactNode } from "react";
import { Young_Serif, Figtree } from "next/font/google";
import "./site.css";

const youngserif = Young_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-young-serif" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });

/** Fonts and stylesheet of the PaintPerfect website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="home-service-09" className={`${youngserif.variable} ${figtree.variable}`}>
      <div className="min-h-dvh bg-[#fbfaf7] font-figtree text-[#1a1a2e]">{children}</div>
    </div>
  );
}
