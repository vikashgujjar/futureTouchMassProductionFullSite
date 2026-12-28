"use client";

import type { ReactNode } from "react";
import { DM_Serif_Display, Outfit } from "next/font/google";
import "./site.css";

const dmserif = DM_Serif_Display({ subsets: ["latin"], display: "swap", preload: false, weight: "400", style: ["normal", "italic"], variable: "--f-dm-serif" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });

/** Fonts and stylesheet of the Core Pilates Studio website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-06" className={`${dmserif.variable} ${outfit.variable}`}>
      <div className="min-h-dvh bg-[#e8eee8] font-outfit text-[#24372f]">{children}</div>
    </div>
  );
}
