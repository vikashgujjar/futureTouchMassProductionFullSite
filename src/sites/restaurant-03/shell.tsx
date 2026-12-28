"use client";

import type { ReactNode } from "react";
import { Lora, DM_Sans, Caveat } from "next/font/google";
import "./site.css";

const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-lora" });
const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });
const caveat = Caveat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-caveat" });

/** Fonts and stylesheet of the Trattoria Nonna website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-03" className={`${lora.variable} ${dmsans.variable} ${caveat.variable}`}>
      <div className="min-h-dvh bg-[#fbf8f1] font-dm-sans text-[#2b2118]">{children}</div>
    </div>
  );
}
