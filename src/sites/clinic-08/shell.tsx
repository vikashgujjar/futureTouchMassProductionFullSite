"use client";

import type { ReactNode } from "react";
import { Barlow_Condensed, Archivo } from "next/font/google";
import "./site.css";

const barlowcondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["500", "600", "700"], variable: "--f-barlow-condensed" });
const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-archivo" });

/** Fonts and stylesheet of the OrthoMove Physio website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="clinic-08" className={`${barlowcondensed.variable} ${archivo.variable}`}>
      <div className="min-h-dvh bg-[#f5f6f2] font-archivo text-[#151515]">{children}</div>
    </div>
  );
}
