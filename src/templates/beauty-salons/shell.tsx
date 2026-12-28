"use client";

import type { ReactNode } from "react";
import { Cormorant_Garamond, Fraunces, Bodoni_Moda, Syne, Space_Grotesk, Manrope, Unbounded, Outfit, Italiana, Marcellus, Montserrat, Figtree, Work_Sans, DM_Sans, Tenor_Sans, Hanken_Grotesk, Abril_Fatface, Mulish } from "next/font/google";
import "./styles.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--f-cormorant" });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-fraunces" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-bodoni" });
const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-syne" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });
const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-unbounded" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });
const italiana = Italiana({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-italiana" });
const marcellus = Marcellus({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-marcellus" });
const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-montserrat" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });
const workSans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });
const tenor = Tenor_Sans({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-tenor" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });
const abril = Abril_Fatface({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-abril" });
const mulish = Mulish({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-mulish" });

const fonts = [cormorant, fraunces, bodoni, syne, spaceGrotesk, manrope, unbounded, outfit, italiana, marcellus, montserrat, figtree, workSans, dmSans, tenor, hanken, abril, mulish].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the beauty-salons templates, around whichever one is shown. */
export default function BeautySalonsShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="beauty-salons" className={fonts}>{children}</div>;
}
