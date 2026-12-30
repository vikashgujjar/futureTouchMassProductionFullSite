"use client";

import type { ReactNode } from "react";
import { Red_Hat_Display } from "next/font/google";
import "./site.css";

const redhat = Red_Hat_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-red-hat" });

/** Fonts and stylesheet of the Sanjeevani Multispeciality website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="clinic-09" className={`${redhat.variable}`}>
      <div className="min-h-dvh bg-[#f4f8fd] font-red-hat text-[#0b2440]">{children}</div>
    </div>
  );
}
