"use client";

import type { ReactNode } from "react";
import { Gloock, Figtree } from "next/font/google";
import "./site.css";

const gloock = Gloock({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-gloock" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });

/** Fonts and stylesheet of the Kolor Kustoms website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="auto-workshop-08" className={`${gloock.variable} ${figtree.variable}`}>
      <div className="min-h-dvh bg-[#fbfaf7] font-figtree text-[#141217]">{children}</div>
    </div>
  );
}
