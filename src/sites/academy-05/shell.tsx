"use client";

import type { ReactNode } from "react";
import { Young_Serif, Figtree } from "next/font/google";
import "./site.css";

const youngserif = Young_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-young-serif" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });

/** Fonts and stylesheet of the Canvas Art Studio website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="academy-05" className={`${youngserif.variable} ${figtree.variable}`}>
      <div className="min-h-dvh bg-[#fffaf3] font-figtree text-[#22180f]">{children}</div>
    </div>
  );
}
