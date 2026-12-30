"use client";

import type { ReactNode } from "react";
import { Kanit, Rubik } from "next/font/google";
import "./site.css";

const kanit = Kanit({ subsets: ["latin"], display: "swap", preload: false, weight: ["600", "800"], style: ["normal", "italic"], variable: "--f-kanit" });
const rubik = Rubik({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-rubik" });

/** Fonts and stylesheet of the Pulse HIIT Studio website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-03" className={`${kanit.variable} ${rubik.variable}`}>
      <div className="min-h-dvh bg-[#f6f6f4] font-rubik text-[#111114]">{children}</div>
    </div>
  );
}
