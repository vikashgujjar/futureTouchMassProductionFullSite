"use client";

import type { ReactNode } from "react";
import { Unbounded, Manrope } from "next/font/google";
import "./site.css";

const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-unbounded" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the Green Bowl Kitchen website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-06" className={`${unbounded.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#fbf8ef] font-manrope text-[#14301c]">{children}</div>
    </div>
  );
}
