"use client";

import type { ReactNode } from "react";
import { Young_Serif, Mulish } from "next/font/google";
import "./site.css";

const youngserif = Young_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-young-serif" });
const mulish = Mulish({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-mulish" });

/** Fonts and stylesheet of the Flow Yoga Loft website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-02" className={`${youngserif.variable} ${mulish.variable}`}>
      <div className="min-h-dvh bg-[#eef0ee] font-mulish text-[#232a40]">{children}</div>
    </div>
  );
}
