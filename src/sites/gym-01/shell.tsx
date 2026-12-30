"use client";

import type { ReactNode } from "react";
import { Oswald, Inter } from "next/font/google";
import "./site.css";

const oswald = Oswald({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-oswald" });
const inter = Inter({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-inter" });

/** Fonts and stylesheet of the Ironclad website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-01" className={`${oswald.variable} ${inter.variable}`}>
      <div className="min-h-dvh bg-[#ffffff] font-inter text-[#151515]">{children}</div>
    </div>
  );
}
