"use client";

import type { ReactNode } from "react";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./site.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });

/** Fonts and stylesheet of the RoadTrip Rentals website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="car-rental-02" className={`${bricolage.variable} ${dmsans.variable}`}>
      <div className="min-h-dvh bg-[#fbf8f3] font-dm-sans text-[#1d2a2f]">{children}</div>
    </div>
  );
}
