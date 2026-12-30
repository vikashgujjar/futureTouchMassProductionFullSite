"use client";

import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./site.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-cormorant" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the Studio Nest Interiors website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="home-service-05" className={`${cormorant.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#faf6f1] font-manrope text-[#2a211c]">{children}</div>
    </div>
  );
}
