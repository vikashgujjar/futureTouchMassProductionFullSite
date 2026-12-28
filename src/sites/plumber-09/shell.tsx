"use client";

import type { ReactNode } from "react";
import { Chakra_Petch, IBM_Plex_Mono } from "next/font/google";
import "./site.css";

const chakra = Chakra_Petch({ subsets: ["latin"], display: "swap", preload: false, weight: ["500", "600", "700"], variable: "--f-chakra" });
const plexmono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500"], variable: "--f-plex-mono" });

/** Fonts and stylesheet of the DrainPro website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="plumber-09" className={`${chakra.variable} ${plexmono.variable}`}>
      <div className="min-h-dvh bg-[#0a0d0a] font-plex-mono text-[#ffffff]">{children}</div>
    </div>
  );
}
