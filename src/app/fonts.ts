/**
 * Typeface slot.
 *
 * The typeface is decided in the design phase, so nothing is loaded yet and the
 * site falls back to the system sans-serif stack (see --font-sans in globals.css).
 *
 * To adopt a web font, load it here with next/font and expose it on the
 * `--font-primary` CSS variable, e.g.
 *
 *   import { Geist } from "next/font/google";
 *   const primary = Geist({ subsets: ["latin"], variable: "--font-primary", display: "swap" });
 *   export const fontClassName = primary.variable;
 *
 * Nothing else needs to change.
 */
export const fontClassName = "";
