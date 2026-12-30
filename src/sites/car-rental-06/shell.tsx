"use client";

import type { ReactNode } from "react";
import { Oswald, Work_Sans } from "next/font/google";
import "./site.css";

const oswald = Oswald({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-oswald" });
const worksans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });

/** Fonts and stylesheet of the SUV Trails website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="car-rental-06" className={`${oswald.variable} ${worksans.variable}`}>
      <div className="min-h-dvh bg-[#f6f4ee] font-work-sans text-[#22241b]">{children}</div>
    </div>
  );
}
