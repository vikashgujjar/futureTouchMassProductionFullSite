"use client";

import type { ReactNode } from "react";
import { Montserrat } from "next/font/google";
import "./site.css";

const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-montserrat" });

/** Fonts and stylesheet of the Apex IIT-JEE Academy website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="academy-01" className={`${montserrat.variable}`}>
      <div className="min-h-dvh bg-[#ffffff] font-montserrat text-[#0f172a]">{children}</div>
    </div>
  );
}
