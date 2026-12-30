"use client";

import type { ReactNode } from "react";
import { Abril_Fatface, Mulish, Caveat } from "next/font/google";
import "./site.css";

const abril = Abril_Fatface({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-abril" });
const mulish = Mulish({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-mulish" });
const caveat = Caveat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-caveat" });

/** Fonts and stylesheet of the Coastal Catch website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-08" className={`${abril.variable} ${mulish.variable} ${caveat.variable}`}>
      <div className="min-h-dvh bg-[#fdfaf4] font-mulish text-[#0f2f46]">{children}</div>
    </div>
  );
}
