"use client";

import type { ReactNode } from "react";
import { Playfair_Display, Work_Sans } from "next/font/google";
import "./site.css";

const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-playfair" });
const worksans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });

/** Fonts and stylesheet of the The Barber Guild website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-06" className={`${playfair.variable} ${worksans.variable}`}>
      <div className="min-h-dvh bg-[#14231c] font-work-sans text-[#efe6d6]">{children}</div>
    </div>
  );
}
