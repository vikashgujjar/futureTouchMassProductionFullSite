"use client";

import type { ReactNode } from "react";
import { Gloock, Epilogue, JetBrains_Mono } from "next/font/google";
import "./site.css";

const gloock = Gloock({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-gloock" });
const epilogue = Epilogue({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-epilogue" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jetbrains" });

/** Fonts and stylesheet of the Brew Theory Coffee website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="restaurant-05" className={`${gloock.variable} ${epilogue.variable} ${jetbrains.variable}`}>
      <div className="min-h-dvh bg-[#fcf8f1] font-epilogue text-[#2a1a12]">{children}</div>
    </div>
  );
}
