"use client";

import type { ReactNode } from "react";
import { Zilla_Slab, DM_Sans } from "next/font/google";
import "./site.css";

const zilla = Zilla_Slab({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "600", "700"], style: ["normal", "italic"], variable: "--f-zilla" });
const dmsans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });

/** Fonts and stylesheet of the Linen Loom website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="boutique-05" className={`${zilla.variable} ${dmsans.variable}`}>
      <div className="min-h-dvh bg-[#f9f7f2] font-dm-sans text-[#26365c]">{children}</div>
    </div>
  );
}
