"use client";

import type { ReactNode } from "react";
import { Outfit } from "next/font/google";
import "./site.css";

const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });

/** Fonts and stylesheet of the TotalHome Care website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="home-service-10" className={`${outfit.variable}`}>
      <div className="min-h-dvh bg-[#f7f7fc] font-outfit text-[#1b1846]">{children}</div>
    </div>
  );
}
