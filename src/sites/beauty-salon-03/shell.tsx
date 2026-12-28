"use client";

import type { ReactNode } from "react";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./site.css";

const spacegrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jetbrains" });

/** Fonts and stylesheet of the Studio Kesh website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-03" className={`${spacegrotesk.variable} ${jetbrains.variable}`}>
      <div className="min-h-dvh bg-[#0d0d0d] font-space-grotesk text-[#f2f0eb]">{children}</div>
    </div>
  );
}
