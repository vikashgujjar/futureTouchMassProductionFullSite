"use client";

import type { ReactNode } from "react";
import { Chakra_Petch, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./site.css";

const chakra = Chakra_Petch({ subsets: ["latin"], display: "swap", preload: false, weight: ["500", "600", "700"], variable: "--f-chakra" });
const plexmono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500"], variable: "--f-plex-mono" });
const plexsans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600"], variable: "--f-plex-sans" });

/** Fonts and stylesheet of the DrainPro website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="plumber-09" className={`${chakra.variable} ${plexmono.variable} ${plexsans.variable}`}>
      <div className="min-h-dvh bg-[#f7f9f7] font-plex-sans text-[#13201a]">{children}</div>
    </div>
  );
}
