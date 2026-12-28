"use client";

import type { ReactNode } from "react";
import { Cormorant_Garamond, Fraunces, Syne, Manrope, Archivo, Bebas_Neue, Oswald, Anton, Unbounded, Outfit, Sora, Plus_Jakarta_Sans, Barlow_Condensed, IBM_Plex_Mono, Figtree, Work_Sans, DM_Sans, Prata } from "next/font/google";
import "./styles.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--f-cormorant" });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-fraunces" });
const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-syne" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });
const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-archivo" });
const bebas = Bebas_Neue({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-bebas" });
const oswald = Oswald({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-oswald" });
const anton = Anton({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-anton" });
const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-unbounded" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });
const sora = Sora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-sora" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700", "800"], variable: "--f-barlow-condensed" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600"], variable: "--f-plex-mono" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });
const workSans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });
const prata = Prata({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-prata" });

const fonts = [cormorant, fraunces, syne, manrope, archivo, bebas, oswald, anton, unbounded, outfit, sora, jakarta, barlowCondensed, plexMono, figtree, workSans, dmSans, prata].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the gyms-fitness templates, around whichever one is shown. */
export default function GymsFitnessShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="gyms-fitness" className={fonts}>{children}</div>;
}
