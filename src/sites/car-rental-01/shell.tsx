"use client";

import type { ReactNode } from "react";
import { Marcellus, Figtree } from "next/font/google";
import "./site.css";

const marcellus = Marcellus({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-marcellus" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });

/** Fonts and stylesheet of the DriveLux website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="car-rental-01" className={`${marcellus.variable} ${figtree.variable}`}>
      <div className="min-h-dvh bg-[#f7f6f3] font-figtree text-[#17171a]">{children}</div>
    </div>
  );
}
