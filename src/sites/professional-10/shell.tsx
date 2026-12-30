"use client";

import type { ReactNode } from "react";
import { Epilogue } from "next/font/google";
import "./site.css";

const epilogue = Epilogue({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-epilogue" });

/** Fonts and stylesheet of the Insight HR Partners website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="professional-10" className={`${epilogue.variable}`}>
      <div className="min-h-dvh bg-[#fbfaff] font-epilogue text-[#1e1b2e]">{children}</div>
    </div>
  );
}
