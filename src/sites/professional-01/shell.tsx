"use client";

import type { ReactNode } from "react";
import { Libre_Baskerville, Work_Sans } from "next/font/google";
import "./site.css";

const baskerville = Libre_Baskerville({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "700"], variable: "--f-baskerville" });
const worksans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });

/** Fonts and stylesheet of the Mehta & Associates website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="professional-01" className={`${baskerville.variable} ${worksans.variable}`}>
      <div className="min-h-dvh bg-[#f8f6f1] font-work-sans text-[#0f1b33]">{children}</div>
    </div>
  );
}
