"use client";

import type { ReactNode } from "react";
import { Barlow_Condensed, Manrope } from "next/font/google";
import "./site.css";

const barlowcondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["500", "600", "700", "800"], variable: "--f-barlow-condensed" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the Ember & Oak website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-01" className={`${barlowcondensed.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#faf7f2] font-manrope text-[#1c1713]">{children}</div>
    </div>
  );
}
