"use client";

import type { ReactNode } from "react";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./site.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });

/** Fonts and stylesheet of the Gearhead Collective website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="auto-workshop-10" className={`${bricolage.variable} ${dmsans.variable}`}>
      <div className="min-h-dvh bg-[#f7f5ef] font-dm-sans text-[#17201c]">{children}</div>
    </div>
  );
}
