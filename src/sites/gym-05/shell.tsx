"use client";

import type { ReactNode } from "react";
import { Anton, Epilogue } from "next/font/google";
import "./site.css";

const anton = Anton({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-anton" });
const epilogue = Epilogue({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-epilogue" });

/** Fonts and stylesheet of the Knockout Boxing Club website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="gym-05" className={`${anton.variable} ${epilogue.variable}`}>
      <div className="min-h-dvh bg-[#ebe7df] font-epilogue text-[#111111]">{children}</div>
    </div>
  );
}
