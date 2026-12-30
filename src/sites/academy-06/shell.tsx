"use client";

import type { ReactNode } from "react";
import { Poppins } from "next/font/google";
import "./site.css";

const poppins = Poppins({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-poppins" });

/** Fonts and stylesheet of the Little Explorers Learning Centre website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="academy-06" className={`${poppins.variable}`}>
      <div className="min-h-dvh bg-[#fffdf7] font-poppins text-[#172033]">{children}</div>
    </div>
  );
}
