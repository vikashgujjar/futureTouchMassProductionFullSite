"use client";

import type { ReactNode } from "react";
import { Cinzel, Manrope } from "next/font/google";
import "./site.css";

const cinzel = Cinzel({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-cinzel" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the Grandmaster Chess Club website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="academy-09" className={`${cinzel.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#fafaf7] font-manrope text-[#111111]">{children}</div>
    </div>
  );
}
