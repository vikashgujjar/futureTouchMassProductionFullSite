"use client";

import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope, Bebas_Neue, Unbounded, Outfit, Plus_Jakarta_Sans, Montserrat, Lora, Barlow_Condensed, IBM_Plex_Sans, Rubik, Urbanist, Teko, Prata, Syncopate } from "next/font/google";
import "./styles.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--f-cormorant" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });
const bebas = Bebas_Neue({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-bebas" });
const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-unbounded" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });
const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-montserrat" });
const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-lora" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700", "800"], variable: "--f-barlow-condensed" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-plex-sans" });
const rubik = Rubik({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-rubik" });
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-urbanist" });
const teko = Teko({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-teko" });
const prata = Prata({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-prata" });
const syncopate = Syncopate({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "700"], variable: "--f-syncopate" });

const fonts = [cormorant, manrope, bebas, unbounded, outfit, jakarta, montserrat, lora, barlowCondensed, plexSans, rubik, urbanist, teko, prata, syncopate].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the car-rentals templates, around whichever one is shown. */
export default function CarRentalsShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="car-rentals" className={fonts}>{children}</div>;
}
