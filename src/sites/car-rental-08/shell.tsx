"use client";

import type { ReactNode } from "react";
import { Playfair_Display, Nunito } from "next/font/google";
import "./site.css";

const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-playfair" });
const nunito = Nunito({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-nunito" });

/** Fonts and stylesheet of the Royal Wedding Cars website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="car-rental-08" className={`${playfair.variable} ${nunito.variable}`}>
      <div className="min-h-dvh bg-[#fbf7f1] font-nunito text-[#2a1a1d]">{children}</div>
    </div>
  );
}
