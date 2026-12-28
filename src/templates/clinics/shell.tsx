"use client";

import type { ReactNode } from "react";
import { Fraunces, Manrope, Archivo, Outfit, Sora, Libre_Baskerville, Barlow_Condensed, IBM_Plex_Sans, IBM_Plex_Mono, Red_Hat_Display, DM_Sans, Tenor_Sans, Newsreader, Nunito, Fredoka } from "next/font/google";
import "./styles.css";

const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-fraunces" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });
const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-archivo" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });
const sora = Sora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-sora" });
const baskerville = Libre_Baskerville({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-baskerville" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700", "800"], variable: "--f-barlow-condensed" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-plex-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600"], variable: "--f-plex-mono" });
const redHat = Red_Hat_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-red-hat" });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });
const tenor = Tenor_Sans({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-tenor" });
const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-newsreader" });
const nunito = Nunito({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-nunito" });
const fredoka = Fredoka({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-fredoka" });

const fonts = [fraunces, manrope, archivo, outfit, sora, baskerville, barlowCondensed, plexSans, plexMono, redHat, dmSans, tenor, newsreader, nunito, fredoka].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the clinics templates, around whichever one is shown. */
export default function ClinicsShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="clinics" className={fonts}>{children}</div>;
}
