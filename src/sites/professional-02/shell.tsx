"use client";

import type { ReactNode } from "react";
import { DM_Sans } from "next/font/google";
import "./site.css";

const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });

/** Fonts and stylesheet of the Form Studio Architects website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="professional-02" className={`${dmsans.variable}`}>
      <div className="min-h-dvh bg-[#fafafa] font-dm-sans text-[#111111]">{children}</div>
    </div>
  );
}
