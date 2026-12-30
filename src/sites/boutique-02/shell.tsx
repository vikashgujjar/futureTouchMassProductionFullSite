"use client";

import type { ReactNode } from "react";
import { Marcellus, Figtree } from "next/font/google";
import "./site.css";

const marcellus = Marcellus({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-marcellus" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });

/** Fonts and stylesheet of the Saanjh website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="boutique-02" className={`${marcellus.variable} ${figtree.variable}`}>
      <div className="min-h-dvh bg-[#fbf6ec] font-figtree text-[#1f2f5c]">{children}</div>
    </div>
  );
}
