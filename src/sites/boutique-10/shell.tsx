"use client";

import type { ReactNode } from "react";
import { Young_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./site.css";

const youngserif = Young_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-young-serif" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });

/** Fonts and stylesheet of the Rang Mahal Textiles website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="boutique-10" className={`${youngserif.variable} ${jakarta.variable}`}>
      <div className="min-h-dvh bg-[#fdf8ef] font-jakarta text-[#2a1a12]">{children}</div>
    </div>
  );
}
