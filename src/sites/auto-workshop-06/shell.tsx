"use client";

import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./site.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });
const plexmono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500"], variable: "--f-plex-mono" });

/** Fonts and stylesheet of the EV Care Hub website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="auto-workshop-06" className={`${jakarta.variable} ${plexmono.variable}`}>
      <div className="min-h-dvh bg-[#07110d] font-jakarta text-[#e8f3ee]">{children}</div>
    </div>
  );
}
