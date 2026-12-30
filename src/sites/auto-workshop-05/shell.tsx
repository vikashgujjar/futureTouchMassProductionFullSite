"use client";

import type { ReactNode } from "react";
import { Marcellus, EB_Garamond } from "next/font/google";
import "./site.css";

const marcellus = Marcellus({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-marcellus" });
const garamond = EB_Garamond({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-garamond" });

/** Fonts and stylesheet of the Heritage Restorations website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="auto-workshop-05" className={`${marcellus.variable} ${garamond.variable}`}>
      <div className="min-h-dvh bg-[#f6f1e7] font-garamond text-[#1f1b16]">{children}</div>
    </div>
  );
}
