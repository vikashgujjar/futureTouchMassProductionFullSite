"use client";

import type { ReactNode } from "react";
import { Fraunces, Bodoni_Moda, Syne, Space_Grotesk, Manrope, Plus_Jakarta_Sans, Lora, EB_Garamond, Figtree, Bricolage_Grotesque, Rubik, Urbanist, Newsreader, Six_Caps } from "next/font/google";
import "./styles.css";

const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-fraunces" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-bodoni" });
const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-syne" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });
const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-lora" });
const garamond = EB_Garamond({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-garamond" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const rubik = Rubik({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-rubik" });
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-urbanist" });
const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-newsreader" });
const sixCaps = Six_Caps({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-six-caps" });

const fonts = [fraunces, bodoni, syne, spaceGrotesk, manrope, jakarta, lora, garamond, figtree, bricolage, rubik, urbanist, newsreader, sixCaps].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the professional-services templates, around whichever one is shown. */
export default function ProfessionalServicesShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="professional-services" className={fonts}>{children}</div>;
}
