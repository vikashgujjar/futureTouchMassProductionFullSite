"use client";

import type { ReactNode } from "react";
import { Prata, Nunito } from "next/font/google";
import "./site.css";

const prata = Prata({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-prata" });
const nunito = Nunito({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-nunito" });

/** Fonts and stylesheet of the Masala Darbar website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-02" className={`${prata.variable} ${nunito.variable}`}>
      <div className="min-h-dvh bg-[#fdf8ef] font-nunito text-[#1f1410]">{children}</div>
    </div>
  );
}
