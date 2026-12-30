"use client";

import type { ReactNode } from "react";
import { Barlow_Condensed, Inter_Tight } from "next/font/google";
import "./site.css";

const barlowcondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["500", "600", "700"], variable: "--f-barlow-condensed" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the FreightLink Logistics website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="b2b-06" className={`${barlowcondensed.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#f5f7fa] font-inter-tight text-[#0b1c33]">{children}</div>
    </div>
  );
}
