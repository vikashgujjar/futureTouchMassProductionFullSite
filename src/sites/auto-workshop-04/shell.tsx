"use client";

import type { ReactNode } from "react";
import { Unbounded, Inter_Tight } from "next/font/google";
import "./site.css";

const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-unbounded" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the Pit Stop Express website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="auto-workshop-04" className={`${unbounded.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#f4f3ee] font-inter-tight text-[#0b0b0b]">{children}</div>
    </div>
  );
}
