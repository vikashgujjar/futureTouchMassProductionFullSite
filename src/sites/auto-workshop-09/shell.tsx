"use client";

import type { ReactNode } from "react";
import { Bebas_Neue, Manrope } from "next/font/google";
import "./site.css";

const bebas = Bebas_Neue({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-bebas" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the FleetCare website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="auto-workshop-09" className={`${bebas.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#efe6d4] font-manrope text-[#13233a]">{children}</div>
    </div>
  );
}
