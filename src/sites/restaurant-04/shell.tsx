"use client";

import type { ReactNode } from "react";
import { Archivo_Black, Outfit } from "next/font/google";
import "./site.css";

const archivoblack = Archivo_Black({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-archivo-black" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });

/** Fonts and stylesheet of the Kōji Ramen Bar website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-04" className={`${archivoblack.variable} ${outfit.variable}`}>
      <div className="min-h-dvh bg-[#faf8f4] font-outfit text-[#141414]">{children}</div>
    </div>
  );
}
