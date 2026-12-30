"use client";

import type { ReactNode } from "react";
import { Manrope } from "next/font/google";
import "./site.css";

const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the Northstar Consulting website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="professional-04" className={`${manrope.variable}`}>
      <div className="min-h-dvh bg-[#f5f8fa] font-manrope text-[#0b1f33]">{children}</div>
    </div>
  );
}
