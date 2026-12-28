"use client";

import type { ReactNode } from "react";
import { Bodoni_Moda, IBM_Plex_Sans } from "next/font/google";
import "./site.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-bodoni" });
const plexsans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600"], variable: "--f-plex-sans" });

/** Fonts and stylesheet of the Monochrome Men website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="boutique-06" className={`${bodoni.variable} ${plexsans.variable}`}>
      <div className="min-h-dvh bg-[#1b1b1d] font-plex-sans text-[#f2efe9]">{children}</div>
    </div>
  );
}
