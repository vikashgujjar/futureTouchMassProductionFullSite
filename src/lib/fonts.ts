import { Instrument_Serif, Inter_Tight } from "next/font/google";

/*
 * The two fonts of the gallery itself, preloaded on every page. Template fonts are declared per industry in
 * templates/<industry>/shell.tsx, so a page only receives the font definitions its industry uses.
 */
const interTight = Inter_Tight({ subsets: ["latin"], display: "swap", variable: "--f-inter-tight" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], display: "swap", weight: "400", style: ["normal", "italic"], variable: "--f-instrument-serif" });

export const fontVariables = `${interTight.variable} ${instrumentSerif.variable}`;
