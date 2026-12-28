"use client";

import type { ReactNode } from "react";
import { Epilogue, JetBrains_Mono } from "next/font/google";
import "./site.css";

const epilogue = Epilogue({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-epilogue" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jetbrains" });

/** Fonts and stylesheet of the PipeLine Masters website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="plumber-07" className={`${epilogue.variable} ${jetbrains.variable}`}>
      <div className="min-h-dvh bg-[#fbfbf8] font-epilogue text-[#0b1f3a]">{children}</div>
    </div>
  );
}
