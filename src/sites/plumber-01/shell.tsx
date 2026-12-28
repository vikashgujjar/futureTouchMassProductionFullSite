"use client";

import type { ReactNode } from "react";
import { Barlow_Condensed, Manrope } from "next/font/google";
import "./site.css";

const barlowcondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["600", "700"], variable: "--f-barlow-condensed" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the FlowRight Plumbing website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="plumber-01" className={`${barlowcondensed.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#eef1f4] font-manrope text-[#0b1a2c]">{children}</div>
    </div>
  );
}
