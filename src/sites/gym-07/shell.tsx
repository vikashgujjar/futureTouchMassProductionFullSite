"use client";

import type { ReactNode } from "react";
import { Teko, Hanken_Grotesk } from "next/font/google";
import "./site.css";

const teko = Teko({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-teko" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });

/** Fonts and stylesheet of the Ascend Box website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-07" className={`${teko.variable} ${hanken.variable}`}>
      <div className="min-h-dvh bg-[#f5f5f2] font-hanken text-[#1f2328]">{children}</div>
    </div>
  );
}
