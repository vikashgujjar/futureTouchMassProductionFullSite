"use client";

import type { ReactNode } from "react";
import { Prata, Plus_Jakarta_Sans } from "next/font/google";
import "./site.css";

const prata = Prata({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-prata" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });

/** Fonts and stylesheet of the Ojas Ayurvedic Spa website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-09" className={`${prata.variable} ${jakarta.variable}`}>
      <div className="min-h-dvh bg-[#efe4cc] font-jakarta text-[#2b1d12]">{children}</div>
    </div>
  );
}
