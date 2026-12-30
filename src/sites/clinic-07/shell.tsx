"use client";

import type { ReactNode } from "react";
import { Tenor_Sans, Manrope } from "next/font/google";
import "./site.css";

const tenor = Tenor_Sans({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-tenor" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the Derma Studio website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="clinic-07" className={`${tenor.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#f7f1ec] font-manrope text-[#3a2b2b]">{children}</div>
    </div>
  );
}
