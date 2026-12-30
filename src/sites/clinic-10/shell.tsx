"use client";

import type { ReactNode } from "react";
import { Newsreader, DM_Sans } from "next/font/google";
import "./site.css";

const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-newsreader" });
const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });

/** Fonts and stylesheet of the MindSpace Therapy website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="clinic-10" className={`${newsreader.variable} ${dmsans.variable}`}>
      <div className="min-h-dvh bg-[#f6f4f9] font-dm-sans text-[#2d2838]">{children}</div>
    </div>
  );
}
