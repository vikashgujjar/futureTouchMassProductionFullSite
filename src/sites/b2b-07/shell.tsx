"use client";

import type { ReactNode } from "react";
import { Lora, Figtree } from "next/font/google";
import "./site.css";

const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-lora" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });

/** Fonts and stylesheet of the AgroPure Foods website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="b2b-07" className={`${lora.variable} ${figtree.variable}`}>
      <div className="min-h-dvh bg-[#f8f8f1] font-figtree text-[#1d2a14]">{children}</div>
    </div>
  );
}
