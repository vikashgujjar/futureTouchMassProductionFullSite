"use client";

import type { ReactNode } from "react";
import { Playfair_Display, Work_Sans } from "next/font/google";
import "./site.css";

const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-playfair" });
const worksans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });

/** Fonts and stylesheet of the Shree Textile Mills website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="b2b-05" className={`${playfair.variable} ${worksans.variable}`}>
      <div className="min-h-dvh bg-[#f7f4ec] font-work-sans text-[#1a1d2b]">{children}</div>
    </div>
  );
}
