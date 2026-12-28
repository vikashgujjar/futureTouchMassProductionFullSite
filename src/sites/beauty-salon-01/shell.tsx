"use client";

import type { ReactNode } from "react";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./site.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-bodoni" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the Maison Velour website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-01" className={`${bodoni.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#f6f1e9] font-manrope text-[#141210]">{children}</div>
    </div>
  );
}
