"use client";

import type { ReactNode } from "react";
import { Playfair_Display, Manrope } from "next/font/google";
import "./site.css";

const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-playfair" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the Maison Velour website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-01" className={`${playfair.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#fbf9f7] font-manrope text-[#232020]">{children}</div>
    </div>
  );
}
