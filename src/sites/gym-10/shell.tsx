"use client";

import type { ReactNode } from "react";
import { Cormorant, Manrope } from "next/font/google";
import "./site.css";

const cormorant = Cormorant({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-cormorant" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the Summit Fitness Club website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-10" className={`${cormorant.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#f7f4ee] font-manrope text-[#1c1a17]">{children}</div>
    </div>
  );
}
