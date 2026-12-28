"use client";

import type { ReactNode } from "react";
import { Manrope, Archivo, Archivo_Black, Bebas_Neue, Outfit, Sora, Chakra_Petch, IBM_Plex_Sans, Young_Serif, Red_Hat_Display, Rubik, Hanken_Grotesk, Newsreader, Caveat, Rajdhani, Nunito } from "next/font/google";
import "./styles.css";

const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });
const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-archivo" });
const archivoBlack = Archivo_Black({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-archivo-black" });
const bebas = Bebas_Neue({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-bebas" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });
const sora = Sora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-sora" });
const chakra = Chakra_Petch({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-chakra" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-plex-sans" });
const youngSerif = Young_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-young-serif" });
const redHat = Red_Hat_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-red-hat" });
const rubik = Rubik({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-rubik" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });
const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-newsreader" });
const caveat = Caveat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-caveat" });
const rajdhani = Rajdhani({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-rajdhani" });
const nunito = Nunito({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-nunito" });

const fonts = [manrope, archivo, archivoBlack, bebas, outfit, sora, chakra, plexSans, youngSerif, redHat, rubik, hanken, newsreader, caveat, rajdhani, nunito].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the plumbers-electricians templates, around whichever one is shown. */
export default function PlumbersElectriciansShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="plumbers-electricians" className={fonts}>{children}</div>;
}
