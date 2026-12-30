"use client";

import type { ReactNode } from "react";
import { Space_Grotesk, Inter_Tight } from "next/font/google";
import "./site.css";

const spacegrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the Apex Precision Engineering website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="b2b-01" className={`${spacegrotesk.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#f5f7f9] font-inter-tight text-[#14181c]">{children}</div>
    </div>
  );
}
