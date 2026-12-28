"use client";

import type { ReactNode } from "react";
import { Playfair_Display, Fraunces, Syne, Space_Grotesk, Archivo, Outfit, Sora, IBM_Plex_Mono, JetBrains_Mono, Bricolage_Grotesque, Gloock, Red_Hat_Display, DM_Sans, Newsreader, Caveat, Teko, Nunito, Fredoka, Kanit } from "next/font/google";
import "./styles.css";

const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-playfair" });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-fraunces" });
const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-syne" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-archivo" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });
const sora = Sora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-sora" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600"], variable: "--f-plex-mono" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jetbrains" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const gloock = Gloock({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-gloock" });
const redHat = Red_Hat_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-red-hat" });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });
const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-newsreader" });
const caveat = Caveat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-caveat" });
const teko = Teko({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-teko" });
const nunito = Nunito({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-nunito" });
const fredoka = Fredoka({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-fredoka" });
const kanit = Kanit({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700", "800"], variable: "--f-kanit" });

const fonts = [playfair, fraunces, syne, spaceGrotesk, archivo, outfit, sora, plexMono, jetbrains, bricolage, gloock, redHat, dmSans, newsreader, caveat, teko, nunito, fredoka, kanit].map((f) => f.variable).join(" ");

/** Stylesheet and fonts of the coaching-academies templates, around whichever one is shown. */
export default function CoachingAcademiesShell({ children }: { children: ReactNode }) {
  return <div id="main" data-industry="coaching-academies" className={fonts}>{children}</div>;
}
