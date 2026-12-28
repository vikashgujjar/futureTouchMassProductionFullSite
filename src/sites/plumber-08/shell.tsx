"use client";

import type { ReactNode } from "react";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./site.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });

/** Fonts and stylesheet of the BrightSpark Solar website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="plumber-08" className={`${bricolage.variable} ${dmsans.variable}`}>
      <div className="min-h-dvh bg-[#fff8ec] font-dm-sans text-[#102542]">{children}</div>
    </div>
  );
}
