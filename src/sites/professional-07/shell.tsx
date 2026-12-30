"use client";

import type { ReactNode } from "react";
import { Instrument_Serif, Instrument_Sans } from "next/font/google";
import "./site.css";

const instrumentserif = Instrument_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-instrument-serif" });
const instrumentsans = Instrument_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-instrument-sans" });

/** Fonts and stylesheet of the Clarity Business Coaching website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="professional-07" className={`${instrumentserif.variable} ${instrumentsans.variable}`}>
      <div className="min-h-dvh bg-[#fbf8f4] font-instrument-sans text-[#1c1917]">{children}</div>
    </div>
  );
}
