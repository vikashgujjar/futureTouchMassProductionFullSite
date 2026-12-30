"use client";

import type { ReactNode } from "react";
import { Sora, Hanken_Grotesk } from "next/font/google";
import "./site.css";

const sora = Sora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-sora" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });

/** Fonts and stylesheet of the CityHop website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="car-rental-03" className={`${sora.variable} ${hanken.variable}`}>
      <div className="min-h-dvh bg-[#f7f7fb] font-hanken text-[#1a1730]">{children}</div>
    </div>
  );
}
