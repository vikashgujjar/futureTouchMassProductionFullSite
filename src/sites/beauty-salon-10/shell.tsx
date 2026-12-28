"use client";

import type { ReactNode } from "react";
import { DM_Serif_Display, Red_Hat_Display } from "next/font/google";
import "./site.css";

const dmserif = DM_Serif_Display({ subsets: ["latin"], display: "swap", preload: false, weight: "400", style: ["normal", "italic"], variable: "--f-dm-serif" });
const redhat = Red_Hat_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-red-hat" });

/** Fonts and stylesheet of the Halo Hair Lab website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-10" className={`${dmserif.variable} ${redhat.variable}`}>
      <div className="min-h-dvh bg-[#f4efe8] font-red-hat text-[#1c1714]">{children}</div>
    </div>
  );
}
