"use client";

import type { ReactNode } from "react";
import { Newsreader, Mulish, Caveat } from "next/font/google";
import "./site.css";

const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-newsreader" });
const mulish = Mulish({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-mulish" });
const caveat = Caveat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-caveat" });

/** Fonts and stylesheet of the Vivaah Bridal House website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="boutique-04" className={`${newsreader.variable} ${mulish.variable} ${caveat.variable}`}>
      <div className="min-h-dvh bg-[#fbf4e6] font-mulish text-[#3a1f1a]">{children}</div>
    </div>
  );
}
