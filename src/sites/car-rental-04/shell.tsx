"use client";

import type { ReactNode } from "react";
import { Cormorant_Garamond, Mulish } from "next/font/google";
import "./site.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-cormorant" });
const mulish = Mulish({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-mulish" });

/** Fonts and stylesheet of the Elite Chauffeurs website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="car-rental-04" className={`${cormorant.variable} ${mulish.variable}`}>
      <div className="min-h-dvh bg-[#faf8f4] font-mulish text-[#1b1b1b]">{children}</div>
    </div>
  );
}
