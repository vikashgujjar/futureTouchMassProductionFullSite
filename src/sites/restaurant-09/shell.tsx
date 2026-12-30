"use client";

import type { ReactNode } from "react";
import { Bebas_Neue, Figtree, Caveat } from "next/font/google";
import "./site.css";

const bebas = Bebas_Neue({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-bebas" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });
const caveat = Caveat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-caveat" });

/** Fonts and stylesheet of the Smoke Street BBQ website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-09" className={`${bebas.variable} ${figtree.variable} ${caveat.variable}`}>
      <div className="min-h-dvh bg-[#faf7f2] font-figtree text-[#161311]">{children}</div>
    </div>
  );
}
