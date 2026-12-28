"use client";

import type { ReactNode } from "react";
import { Instrument_Sans, Fraunces, Syne, Space_Grotesk, Manrope, Archivo_Black, Oswald, Plus_Jakarta_Sans, Poppins, Figtree, Bricolage_Grotesque, Gloock, Work_Sans, Hanken_Grotesk } from "next/font/google";
import "./styles.css";

const instrumentSans = Instrument_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-instrument-sans" });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-fraunces" });
const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-syne" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });
const archivoBlack = Archivo_Black({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-archivo-black" });
const oswald = Oswald({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-oswald" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });
const poppins = Poppins({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700", "800"], variable: "--f-poppins" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const gloock = Gloock({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-gloock" });
const workSans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });

const fonts = [instrumentSans, fraunces, syne, spaceGrotesk, manrope, archivoBlack, oswald, jakarta, poppins, figtree, bricolage, gloock, workSans, hanken].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the home-services templates, around whichever one is shown. */
export default function HomeServicesShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="home-services" className={fonts}>{children}</div>;
}
