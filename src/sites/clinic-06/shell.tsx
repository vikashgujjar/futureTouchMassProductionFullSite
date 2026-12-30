"use client";

import type { ReactNode } from "react";
import { Sora, Hanken_Grotesk } from "next/font/google";
import "./site.css";

const sora = Sora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-sora" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });

/** Fonts and stylesheet of the Clarity Eye Centre website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="clinic-06" className={`${sora.variable} ${hanken.variable}`}>
      <div className="min-h-dvh bg-[#f8f9ff] font-hanken text-[#0a1030]">{children}</div>
    </div>
  );
}
