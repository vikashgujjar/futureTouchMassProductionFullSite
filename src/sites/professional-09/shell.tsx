"use client";

import type { ReactNode } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./site.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-cormorant" });
const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-montserrat" });

/** Fonts and stylesheet of the Keystone Realty Advisors website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="professional-09" className={`${cormorant.variable} ${montserrat.variable}`}>
      <div className="min-h-dvh bg-[#faf8f4] font-montserrat text-[#1d1b18]">{children}</div>
    </div>
  );
}
