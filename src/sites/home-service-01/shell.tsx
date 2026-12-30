"use client";

import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./site.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });

/** Fonts and stylesheet of the SparkleClean website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="home-service-01" className={`${jakarta.variable}`}>
      <div className="min-h-dvh bg-[#f5fbfd] font-jakarta text-[#0c2a35]">{children}</div>
    </div>
  );
}
