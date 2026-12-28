"use client";

import type { ReactNode } from "react";
import { Fraunces, DM_Sans } from "next/font/google";
import "./site.css";

const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-fraunces" });
const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });

/** Fonts and stylesheet of the Bloom & Bare website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-02" className={`${fraunces.variable} ${dmsans.variable}`}>
      <div className="min-h-dvh bg-[#f1ead9] font-dm-sans text-[#1d2a1f]">{children}</div>
    </div>
  );
}
