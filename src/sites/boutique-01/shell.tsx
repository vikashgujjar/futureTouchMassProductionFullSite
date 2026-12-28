"use client";

import type { ReactNode } from "react";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./site.css";

const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-fraunces" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });

/** Fonts and stylesheet of the Noor Couture website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="boutique-01" className={`${fraunces.variable} ${hanken.variable}`}>
      <div className="min-h-dvh bg-[#f6f1e7] font-hanken text-[#161412]">{children}</div>
    </div>
  );
}
