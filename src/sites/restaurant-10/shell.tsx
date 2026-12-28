"use client";

import type { ReactNode } from "react";
import { Cormorant, Sora } from "next/font/google";
import "./site.css";

const cormorant = Cormorant({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-cormorant" });
const sora = Sora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-sora" });

/** Fonts and stylesheet of the Patisserie Lune website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-10" className={`${cormorant.variable} ${sora.variable}`}>
      <div className="min-h-dvh bg-[#fbf5ee] font-sora text-[#3b2340]">{children}</div>
    </div>
  );
}
