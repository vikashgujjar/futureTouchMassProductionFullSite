"use client";

import type { ReactNode } from "react";
import { Lora, Hanken_Grotesk } from "next/font/google";
import "./site.css";

const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-lora" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });

/** Fonts and stylesheet of the LinguaPro Institute website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="academy-08" className={`${lora.variable} ${hanken.variable}`}>
      <div className="min-h-dvh bg-[#fbfbfd] font-hanken text-[#151a2b]">{children}</div>
    </div>
  );
}
