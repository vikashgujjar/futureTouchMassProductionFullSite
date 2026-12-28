"use client";

import type { ReactNode } from "react";
import { Playfair_Display, Space_Grotesk, Manrope, Archivo_Black, Oswald, Anton, Outfit, Lora, Barlow_Condensed, IBM_Plex_Sans, IBM_Plex_Mono, JetBrains_Mono, Bricolage_Grotesque, Rubik, Abril_Fatface, Kanit, Syncopate, Michroma } from "next/font/google";
import "./styles.css";

const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-playfair" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });
const archivoBlack = Archivo_Black({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-archivo-black" });
const oswald = Oswald({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-oswald" });
const anton = Anton({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-anton" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });
const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-lora" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700", "800"], variable: "--f-barlow-condensed" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-plex-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600"], variable: "--f-plex-mono" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jetbrains" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const rubik = Rubik({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-rubik" });
const abril = Abril_Fatface({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-abril" });
const kanit = Kanit({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700", "800"], variable: "--f-kanit" });
const syncopate = Syncopate({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "700"], variable: "--f-syncopate" });
const michroma = Michroma({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-michroma" });

const fonts = [playfair, spaceGrotesk, manrope, archivoBlack, oswald, anton, outfit, lora, barlowCondensed, plexSans, plexMono, jetbrains, bricolage, rubik, abril, kanit, syncopate, michroma].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the car-workshops templates, around whichever one is shown. */
export default function CarWorkshopsShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="car-workshops" className={fonts}>{children}</div>;
}
