"use client";

import type { ReactNode } from "react";
import { Fraunces, Outfit } from "next/font/google";
import "./site.css";

const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], weight: ["300", "400"], variable: "--f-fraunces" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });

/** Fonts and stylesheet of the AquaFix Pro website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="plumber-05" className={`${fraunces.variable} ${outfit.variable}`}>
      <div className="min-h-dvh bg-[#f6efe4] font-outfit text-[#0c4a52]">{children}</div>
    </div>
  );
}
