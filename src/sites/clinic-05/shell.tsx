"use client";

import type { ReactNode } from "react";
import { Fredoka, Nunito } from "next/font/google";
import "./site.css";

const fredoka = Fredoka({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-fredoka" });
const nunito = Nunito({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-nunito" });

/** Fonts and stylesheet of the Little Sprouts Pediatrics website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="clinic-05" className={`${fredoka.variable} ${nunito.variable}`}>
      <div className="min-h-dvh bg-[#fffbef] font-nunito text-[#1f2d4d]">{children}</div>
    </div>
  );
}
