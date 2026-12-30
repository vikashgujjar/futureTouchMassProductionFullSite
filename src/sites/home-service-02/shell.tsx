"use client";

import type { ReactNode } from "react";
import { Archivo, Inter_Tight } from "next/font/google";
import "./site.css";

const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-archivo" });
const intertight = Inter_Tight({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter-tight" });

/** Fonts and stylesheet of the PestShield website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="home-service-02" className={`${archivo.variable} ${intertight.variable}`}>
      <div className="min-h-dvh bg-[#f7f9f4] font-inter-tight text-[#16220f]">{children}</div>
    </div>
  );
}
