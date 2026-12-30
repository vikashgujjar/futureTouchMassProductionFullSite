"use client";

import type { ReactNode } from "react";
import { Manrope } from "next/font/google";
import "./site.css";

const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the OfficePro Facility Services website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="home-service-08" className={`${manrope.variable}`}>
      <div className="min-h-dvh bg-[#f6f8fa] font-manrope text-[#0f1f2e]">{children}</div>
    </div>
  );
}
