"use client";

import type { ReactNode } from "react";
import { Archivo } from "next/font/google";
import "./site.css";

const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-archivo" });

/** Fonts and stylesheet of the Frame & Light Studio website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="professional-05" className={`${archivo.variable}`}>
      <div className="min-h-dvh bg-[#ffffff] font-archivo text-[#18181b]">{children}</div>
    </div>
  );
}
