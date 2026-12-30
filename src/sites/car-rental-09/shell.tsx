"use client";

import type { ReactNode } from "react";
import { IBM_Plex_Sans } from "next/font/google";
import "./site.css";

const plexsans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-plex-sans" });

/** Fonts and stylesheet of the FleetLease Corporate website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="car-rental-09" className={`${plexsans.variable}`}>
      <div className="min-h-dvh bg-[#f5f8fb] font-plex-sans text-[#0b1b33]">{children}</div>
    </div>
  );
}
