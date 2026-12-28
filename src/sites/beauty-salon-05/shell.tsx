"use client";

import type { ReactNode } from "react";
import { Unbounded, Outfit } from "next/font/google";
import "./site.css";

const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-unbounded" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });

/** Fonts and stylesheet of the Glow Theory website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-05" className={`${unbounded.variable} ${outfit.variable}`}>
      <div className="min-h-dvh bg-[#0b0820] font-outfit text-[#f4f0ff]">{children}</div>
    </div>
  );
}
