"use client";

import type { ReactNode } from "react";
import { Abril_Fatface, Mulish } from "next/font/google";
import "./site.css";

const abril = Abril_Fatface({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-abril" });
const mulish = Mulish({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-mulish" });

/** Fonts and stylesheet of the Sharma & Sons Plumbing website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="plumber-03" className={`${abril.variable} ${mulish.variable}`}>
      <div className="min-h-dvh bg-[#fbf3e2] font-mulish text-[#2a1a12]">{children}</div>
    </div>
  );
}
