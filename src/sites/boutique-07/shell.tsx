"use client";

import type { ReactNode } from "react";
import { Italiana, Urbanist } from "next/font/google";
import "./site.css";

const italiana = Italiana({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-italiana" });
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-urbanist" });

/** Fonts and stylesheet of the Kala Accessories website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="boutique-07" className={`${italiana.variable} ${urbanist.variable}`}>
      <div className="min-h-dvh bg-[#f4f0ea] font-urbanist text-[#1d1a17]">{children}</div>
    </div>
  );
}
