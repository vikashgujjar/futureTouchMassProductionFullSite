"use client";

import type { ReactNode } from "react";
import { Prata, Mulish } from "next/font/google";
import "./site.css";

const prata = Prata({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-prata" });
const mulish = Mulish({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-mulish" });

/** Fonts and stylesheet of the Swara Music School website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="academy-03" className={`${prata.variable} ${mulish.variable}`}>
      <div className="min-h-dvh bg-[#fbf7f2] font-mulish text-[#1f1414]">{children}</div>
    </div>
  );
}
