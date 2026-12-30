"use client";

import type { ReactNode } from "react";
import { Bricolage_Grotesque, Red_Hat_Text } from "next/font/google";
import "./site.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const redhat = Red_Hat_Text({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-red-hat" });

/** Fonts and stylesheet of the Petite Pastel website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="boutique-08" className={`${bricolage.variable} ${redhat.variable}`}>
      <div className="min-h-dvh bg-[#fffcf8] font-red-hat text-[#3b3355]">{children}</div>
    </div>
  );
}
