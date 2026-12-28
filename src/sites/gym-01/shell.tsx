"use client";

import type { ReactNode } from "react";
import { Archivo_Black, Archivo } from "next/font/google";
import "./site.css";

const archivoblack = Archivo_Black({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-archivo-black" });
const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-archivo" });

/** Fonts and stylesheet of the Ironclad website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-01" className={`${archivoblack.variable} ${archivo.variable}`}>
      <div className="min-h-dvh bg-[#f1efe9] font-archivo text-[#0b0b0b]">{children}</div>
    </div>
  );
}
