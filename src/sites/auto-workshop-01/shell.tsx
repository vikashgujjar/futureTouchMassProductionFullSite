"use client";

import type { ReactNode } from "react";
import { Teko, Work_Sans } from "next/font/google";
import "./site.css";

const teko = Teko({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-teko" });
const worksans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });

/** Fonts and stylesheet of the Torque Garage website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="auto-workshop-01" className={`${teko.variable} ${worksans.variable}`}>
      <div className="min-h-dvh bg-[#f4f4f2] font-work-sans text-[#17181b]">{children}</div>
    </div>
  );
}
