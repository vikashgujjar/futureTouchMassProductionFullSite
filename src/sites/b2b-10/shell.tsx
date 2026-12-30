"use client";

import type { ReactNode } from "react";
import { Archivo } from "next/font/google";
import "./site.css";

const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-archivo" });

/** Fonts and stylesheet of the Ironworks Fabrication website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="b2b-10" className={`${archivo.variable}`}>
      <div className="min-h-dvh bg-[#f6f4f1] font-archivo text-[#141210]">{children}</div>
    </div>
  );
}
