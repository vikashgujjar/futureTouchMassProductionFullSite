"use client";

import type { ReactNode } from "react";
import { Sora, Inter_Tight } from "next/font/google";
import "./site.css";

const sora = Sora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-sora" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the Circuit House website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="plumber-06" className={`${sora.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#0d0c1d] font-inter-tight text-[#ffffff]">{children}</div>
    </div>
  );
}
