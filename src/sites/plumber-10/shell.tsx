"use client";

import type { ReactNode } from "react";
import { DM_Serif_Display, Josefin_Sans } from "next/font/google";
import "./site.css";

const dmserif = DM_Serif_Display({ subsets: ["latin"], display: "swap", preload: false, weight: "400", style: ["normal", "italic"], variable: "--f-dm-serif" });
const josefin = Josefin_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-josefin" });

/** Fonts and stylesheet of the Ohm & Co. website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="plumber-10" className={`${dmserif.variable} ${josefin.variable}`}>
      <div className="min-h-dvh bg-[#f4efe6] font-josefin text-[#1c1a17]">{children}</div>
    </div>
  );
}
