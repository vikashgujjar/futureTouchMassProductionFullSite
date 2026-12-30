"use client";

import type { ReactNode } from "react";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./site.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });

/** Fonts and stylesheet of the Handy Hero website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="home-service-07" className={`${bricolage.variable} ${figtree.variable}`}>
      <div className="min-h-dvh bg-[#fffaf3] font-figtree text-[#13203d]">{children}</div>
    </div>
  );
}
