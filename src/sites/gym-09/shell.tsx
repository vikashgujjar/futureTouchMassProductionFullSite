"use client";

import type { ReactNode } from "react";
import { Gloock, Plus_Jakarta_Sans } from "next/font/google";
import "./site.css";

const gloock = Gloock({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-gloock" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });

/** Fonts and stylesheet of the Coach Arjun Rao website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-09" className={`${gloock.variable} ${jakarta.variable}`}>
      <div className="min-h-dvh bg-[#f8f6f1] font-jakarta text-[#101828]">{children}</div>
    </div>
  );
}
