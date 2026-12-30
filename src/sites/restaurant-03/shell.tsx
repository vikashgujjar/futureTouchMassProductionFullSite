"use client";

import type { ReactNode } from "react";
import { Lora, DM_Sans } from "next/font/google";
import "./site.css";

const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-lora" });
const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });

/** Fonts and stylesheet of the Trattoria Nonna website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-03" className={`${lora.variable} ${dmsans.variable}`}>
      <div className="min-h-dvh bg-[#faf7f2] font-dm-sans text-[#2a211b]">{children}</div>
    </div>
  );
}
