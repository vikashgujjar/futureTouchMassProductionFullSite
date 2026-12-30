"use client";

import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./site.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });

/** Fonts and stylesheet of the Elevate IELTS & Careers website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="academy-10" className={`${jakarta.variable}`}>
      <div className="min-h-dvh bg-[#fbfbff] font-jakarta text-[#151634]">{children}</div>
    </div>
  );
}
