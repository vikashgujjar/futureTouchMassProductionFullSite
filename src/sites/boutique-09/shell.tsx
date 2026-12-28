"use client";

import type { ReactNode } from "react";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import "./site.css";

const instrumentserif = Instrument_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", style: ["normal", "italic"], variable: "--f-instrument-serif" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the Atelier Rue website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="boutique-09" className={`${instrumentserif.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#f5f1e8] font-inter-tight text-[#1c2b4a]">{children}</div>
    </div>
  );
}
