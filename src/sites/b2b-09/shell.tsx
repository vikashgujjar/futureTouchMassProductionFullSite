"use client";

import type { ReactNode } from "react";
import { Rubik } from "next/font/google";
import "./site.css";

const rubik = Rubik({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-rubik" });

/** Fonts and stylesheet of the Metro Wholesale Supplies website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="b2b-09" className={`${rubik.variable}`}>
      <div className="min-h-dvh bg-[#f7f7f7] font-rubik text-[#1b1b1b]">{children}</div>
    </div>
  );
}
