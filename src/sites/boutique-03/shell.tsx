"use client";

import type { ReactNode } from "react";
import { Anton, Work_Sans } from "next/font/google";
import "./site.css";

const anton = Anton({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-anton" });
const worksans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });

/** Fonts and stylesheet of the Thread & Theory website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="boutique-03" className={`${anton.variable} ${worksans.variable}`}>
      <div className="min-h-dvh bg-[#f2efe6] font-work-sans text-[#151515]">{children}</div>
    </div>
  );
}
