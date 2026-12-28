"use client";

import type { ReactNode } from "react";
import { Gloock, Urbanist } from "next/font/google";
import "./site.css";

const gloock = Gloock({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-gloock" });
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-urbanist" });

/** Fonts and stylesheet of the Nail Society website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-08" className={`${gloock.variable} ${urbanist.variable}`}>
      <div className="min-h-dvh bg-[#fbf6f0] font-urbanist text-[#1b1416]">{children}</div>
    </div>
  );
}
