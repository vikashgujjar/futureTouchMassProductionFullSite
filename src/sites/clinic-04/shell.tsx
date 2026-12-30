"use client";

import type { ReactNode } from "react";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import "./site.css";

const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-newsreader" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });

/** Fonts and stylesheet of the Heartline Cardiology website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="clinic-04" className={`${newsreader.variable} ${hanken.variable}`}>
      <div className="min-h-dvh bg-[#f7f7f9] font-hanken text-[#0f1c33]">{children}</div>
    </div>
  );
}
