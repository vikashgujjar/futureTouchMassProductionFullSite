"use client";

import type { ReactNode } from "react";
import { Anton, Inter_Tight } from "next/font/google";
import "./site.css";

const anton = Anton({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-anton" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the Velocity Supercars website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="car-rental-10" className={`${anton.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#f5f5f4] font-inter-tight text-[#111111]">{children}</div>
    </div>
  );
}
