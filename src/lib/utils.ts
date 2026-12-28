import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export const pad2 = (n: number): string => String(n).padStart(2, "0");

/** Formats a number as Indian Rupees, e.g. 2499 → "₹2,499". */
export const inr = (n: number): string => `₹${n.toLocaleString("en-IN")}`;

/** True when a hex colour is light enough to need dark text on top. */
export function isLight(hex: string): boolean {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.6;
}

/** Inline CSS custom properties, typed: style={vars({ "--i": 2 })}. */
export const vars = (v: Record<`--${string}`, string | number>) => v as React.CSSProperties;
