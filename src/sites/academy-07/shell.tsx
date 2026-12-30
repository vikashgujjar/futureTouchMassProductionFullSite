"use client";

import type { ReactNode } from "react";
import { Barlow_Condensed, Inter_Tight } from "next/font/google";
import "./site.css";

const barlowcondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["500", "600", "700"], variable: "--f-barlow-condensed" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the Champions Sports Academy website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="academy-07" className={`${barlowcondensed.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#ffffff] font-inter-tight text-[#0f1a14]">{children}</div>
    </div>
  );
}
