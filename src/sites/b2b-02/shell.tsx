"use client";

import type { ReactNode } from "react";
import { Oswald, Inter_Tight } from "next/font/google";
import "./site.css";

const oswald = Oswald({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-oswald" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the Bharat Steel Traders website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="b2b-02" className={`${oswald.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#f6f6f4] font-inter-tight text-[#151515]">{children}</div>
    </div>
  );
}
