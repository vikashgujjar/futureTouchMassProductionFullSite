"use client";

import type { ReactNode } from "react";
import { Lora, Work_Sans } from "next/font/google";
import "./site.css";

const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-lora" });
const worksans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });

/** Fonts and stylesheet of the Verdant Landscapes website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="home-service-04" className={`${lora.variable} ${worksans.variable}`}>
      <div className="min-h-dvh bg-[#f7f4ec] font-work-sans text-[#1b2a1e]">{children}</div>
    </div>
  );
}
