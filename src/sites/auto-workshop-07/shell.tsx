"use client";

import type { ReactNode } from "react";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import "./site.css";

const barlowcondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["500", "600", "700", "800"], variable: "--f-barlow-condensed" });
const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });

/** Fonts and stylesheet of the Highway Tyres website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="auto-workshop-07" className={`${barlowcondensed.variable} ${dmsans.variable}`}>
      <div className="min-h-dvh bg-[#e9e7e1] font-dm-sans text-[#151515]">{children}</div>
    </div>
  );
}
