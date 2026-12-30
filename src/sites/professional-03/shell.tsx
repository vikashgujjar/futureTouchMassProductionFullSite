"use client";

import type { ReactNode } from "react";
import { Lora, Mulish } from "next/font/google";
import "./site.css";

const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-lora" });
const mulish = Mulish({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-mulish" });

/** Fonts and stylesheet of the Ledger & Co. website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="professional-03" className={`${lora.variable} ${mulish.variable}`}>
      <div className="min-h-dvh bg-[#f7f4ec] font-mulish text-[#16211c]">{children}</div>
    </div>
  );
}
