"use client";

import type { ReactNode } from "react";
import { Instrument_Sans, Playfair_Display, Bodoni_Moda, Space_Grotesk, Manrope, Archivo_Black, Plus_Jakarta_Sans, Italiana, Josefin_Sans, Montserrat, Lora, Poppins, Gloock, Cinzel, Newsreader, Nunito, Fredoka, Prata, Abril_Fatface } from "next/font/google";
import "./styles.css";

const instrumentSans = Instrument_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-instrument-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-playfair" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-bodoni" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });
const archivoBlack = Archivo_Black({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-archivo-black" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });
const italiana = Italiana({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-italiana" });
const josefin = Josefin_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-josefin" });
const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-montserrat" });
const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-lora" });
const poppins = Poppins({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700", "800"], variable: "--f-poppins" });
const gloock = Gloock({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-gloock" });
const cinzel = Cinzel({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-cinzel" });
const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-newsreader" });
const nunito = Nunito({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-nunito" });
const fredoka = Fredoka({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-fredoka" });
const prata = Prata({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-prata" });
const abril = Abril_Fatface({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-abril" });

const fonts = [instrumentSans, playfair, bodoni, spaceGrotesk, manrope, archivoBlack, jakarta, italiana, josefin, montserrat, lora, poppins, gloock, cinzel, newsreader, nunito, fredoka, prata, abril].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the boutiques templates, around whichever one is shown. */
export default function BoutiquesShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="boutiques" className={fonts}>{children}</div>;
}
