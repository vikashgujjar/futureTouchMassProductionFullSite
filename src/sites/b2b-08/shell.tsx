"use client";

import type { ReactNode } from "react";
import { Sora, DM_Sans } from "next/font/google";
import "./site.css";

const sora = Sora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-sora" });
const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });

/** Fonts and stylesheet of the Kinetic Automation website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="b2b-08" className={`${sora.variable} ${dmsans.variable}`}>
      <div className="min-h-dvh bg-[#f5f9fa] font-dm-sans text-[#0b1418]">{children}</div>
    </div>
  );
}
