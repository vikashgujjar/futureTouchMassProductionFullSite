"use client";

import type { ReactNode } from "react";
import { Playfair_Display, Cormorant_Garamond, DM_Serif_Display, Fraunces, Space_Grotesk, Anton, Italiana, Josefin_Sans, Figtree, Bricolage_Grotesque, Young_Serif, Rubik, Work_Sans, DM_Sans, Caveat, Mulish, Six_Caps } from "next/font/google";
import "./styles.css";

const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-playfair" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--f-cormorant" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], display: "swap", preload: false, weight: "400", style: ["normal", "italic"], variable: "--f-dm-serif" });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-fraunces" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const anton = Anton({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-anton" });
const italiana = Italiana({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-italiana" });
const josefin = Josefin_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-josefin" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const youngSerif = Young_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-young-serif" });
const rubik = Rubik({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-rubik" });
const workSans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });
const caveat = Caveat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-caveat" });
const mulish = Mulish({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-mulish" });
const sixCaps = Six_Caps({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-six-caps" });

const fonts = [playfair, cormorant, dmSerif, fraunces, spaceGrotesk, anton, italiana, josefin, figtree, bricolage, youngSerif, rubik, workSans, dmSans, caveat, mulish, sixCaps].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the restaurants templates, around whichever one is shown. */
export default function RestaurantsShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="restaurants" className={fonts}>{children}</div>;
}
