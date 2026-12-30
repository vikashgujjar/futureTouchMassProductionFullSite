"use client";

import type { ReactNode } from "react";
import { IBM_Plex_Sans } from "next/font/google";
import "./site.css";

const plexsans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-plex-sans" });

/** Fonts and stylesheet of the CodeCraft Bootcamp website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="academy-02" className={`${plexsans.variable}`}>
      <div className="min-h-dvh bg-[#f8faf8] font-plex-sans text-[#0c1410]">{children}</div>
    </div>
  );
}
