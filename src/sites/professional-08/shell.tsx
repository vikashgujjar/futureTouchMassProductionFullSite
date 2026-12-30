"use client";

import type { ReactNode } from "react";
import { Unbounded, Outfit } from "next/font/google";
import "./site.css";

const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-unbounded" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });

/** Fonts and stylesheet of the Pixel & Pine website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="professional-08" className={`${unbounded.variable} ${outfit.variable}`}>
      <div className="min-h-dvh bg-[#fbfaf6] font-outfit text-[#1a1d1b]">{children}</div>
    </div>
  );
}
