"use client";

import type { ReactNode } from "react";
import { Epilogue, Manrope } from "next/font/google";
import "./site.css";

const epilogue = Epilogue({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-epilogue" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });

/** Fonts and stylesheet of the GreenMile EV Rentals website. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div data-site="car-rental-07" className={`${epilogue.variable} ${manrope.variable}`}>
      <div className="min-h-dvh bg-[#f7faf8] font-manrope text-[#10231a]">{children}</div>
    </div>
  );
}
