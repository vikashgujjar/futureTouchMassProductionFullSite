"use client";

import type { ReactNode } from "react";
import { Unbounded, Figtree } from "next/font/google";
import "./site.css";

const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-unbounded" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });

/** Fonts and stylesheet of the Velocity Spin website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-08" className={`${unbounded.variable} ${figtree.variable}`}>
      <div className="min-h-dvh bg-[#0b0b0f] font-figtree text-[#f3f3f0]">{children}</div>
    </div>
  );
}
