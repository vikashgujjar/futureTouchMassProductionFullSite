"use client";

import type { ReactNode } from "react";
import { Marcellus, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import "./site.css";

const marcellus = Marcellus({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-marcellus" });
const worksans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });
const plexmono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "600"], variable: "--f-plex-mono" });

/** Fonts and stylesheet of the The Saffron Table website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-07" className={`${marcellus.variable} ${worksans.variable} ${plexmono.variable}`}>
      <div className="min-h-dvh bg-[#f5efe4] font-work-sans text-[#1b1a24]">{children}</div>
    </div>
  );
}
