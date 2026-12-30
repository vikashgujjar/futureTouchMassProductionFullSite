"use client";

import type { ReactNode } from "react";
import { Zilla_Slab, Hanken_Grotesk } from "next/font/google";
import "./site.css";

const zilla = Zilla_Slab({ subsets: ["latin"], display: "swap", preload: false, weight: ["500", "600", "700"], variable: "--f-zilla" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });

/** Fonts and stylesheet of the Verma Tax Advisory website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="professional-06" className={`${zilla.variable} ${hanken.variable}`}>
      <div className="min-h-dvh bg-[#f6f8fb] font-hanken text-[#14202e]">{children}</div>
    </div>
  );
}
