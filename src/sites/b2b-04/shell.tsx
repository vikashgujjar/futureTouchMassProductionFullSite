"use client";

import type { ReactNode } from "react";
import { Manrope } from "next/font/google";
import "./site.css";

const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the Nova Polymers website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="b2b-04" className={`${manrope.variable}`}>
      <div className="min-h-dvh bg-[#fbfaff] font-manrope text-[#150b33]">{children}</div>
    </div>
  );
}
