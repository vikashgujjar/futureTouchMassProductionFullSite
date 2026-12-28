"use client";

import type { ReactNode } from "react";
import { Space_Grotesk, Newsreader } from "next/font/google";
import "./site.css";

const spacegrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-newsreader" });

/** Fonts and stylesheet of the Peak Performance Lab website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-04" className={`${spacegrotesk.variable} ${newsreader.variable}`}>
      <div className="min-h-dvh bg-[#f5f7f2] font-space-grotesk text-[#14213d]">{children}</div>
    </div>
  );
}
