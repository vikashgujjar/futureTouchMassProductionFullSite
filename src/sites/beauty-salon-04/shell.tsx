"use client";

import type { ReactNode } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./site.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--f-cormorant" });
const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-montserrat" });

/** Fonts and stylesheet of the Aurelia Bridal Atelier website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="beauty-salon-04" className={`${cormorant.variable} ${montserrat.variable}`}>
      <div className="min-h-dvh bg-[#f8f1e7] font-montserrat text-[#3a1a1f]">{children}</div>
    </div>
  );
}
