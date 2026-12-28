"use client";

import type { ReactNode } from "react";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import "./site.css";

const instrument = Instrument_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", style: ["normal", "italic"], variable: "--f-instrument-serif" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the Lumière Skin & Spa website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-07" className={`${instrument.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#f3f1ed] font-inter-tight text-[#101d26]">{children}</div>
    </div>
  );
}
