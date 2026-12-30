"use client";

import type { ReactNode } from "react";
import { Oswald, Inter_Tight } from "next/font/google";
import "./site.css";

const oswald = Oswald({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-oswald" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the BuildRight Renovations website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="home-service-06" className={`${oswald.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#f6f5f3] font-inter-tight text-[#1c1c1c]">{children}</div>
    </div>
  );
}
