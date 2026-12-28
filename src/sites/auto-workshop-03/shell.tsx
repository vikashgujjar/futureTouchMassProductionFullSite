"use client";

import type { ReactNode } from "react";
import { Syne, Urbanist } from "next/font/google";
import "./site.css";

const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-syne" });
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-urbanist" });

/** Fonts and stylesheet of the Shine Lab website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="auto-workshop-03" className={`${syne.variable} ${urbanist.variable}`}>
      <div className="min-h-dvh bg-[#f3f4f6] font-urbanist text-[#0a0d14]">{children}</div>
    </div>
  );
}
