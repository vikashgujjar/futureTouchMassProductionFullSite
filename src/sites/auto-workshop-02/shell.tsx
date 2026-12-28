"use client";

import type { ReactNode } from "react";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./site.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-bodoni" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });

/** Fonts and stylesheet of the Precision Motorworks website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="auto-workshop-02" className={`${bodoni.variable} ${hanken.variable}`}>
      <div className="min-h-dvh bg-[#eceae5] font-hanken text-[#121212]">{children}</div>
    </div>
  );
}
