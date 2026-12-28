"use client";

import type { ReactNode } from "react";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./site.css";

const spacegrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jetbrains" });

/** Fonts and stylesheet of the Volt & Wire Electricals website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="plumber-02" className={`${spacegrotesk.variable} ${jetbrains.variable}`}>
      <div className="min-h-dvh bg-[#f4f5f0] font-space-grotesk text-[#10233d]">{children}</div>
    </div>
  );
}
