"use client";

import type { ReactNode } from "react";
import { Josefin_Sans, Work_Sans } from "next/font/google";
import "./site.css";

const josefin = Josefin_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-josefin" });
const worksans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });

/** Fonts and stylesheet of the Nritya Dance Academy website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="academy-04" className={`${josefin.variable} ${worksans.variable}`}>
      <div className="min-h-dvh bg-[#fdfaff] font-work-sans text-[#1a1220]">{children}</div>
    </div>
  );
}
