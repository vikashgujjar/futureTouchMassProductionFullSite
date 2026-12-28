"use client";

type LoaderArgs = { src: string; width: number; quality?: number };

/** Maps next/image requests onto the Unsplash / Pexels CDNs (responsive, auto-format). */
export default function imageLoader({ src, width, quality }: LoaderArgs): string {
  const q = quality ?? 72;
  if (src.startsWith("https://images.unsplash.com/")) {
    return `${src}?auto=format&fit=crop&w=${width}&q=${q}`;
  }
  if (src.startsWith("https://images.pexels.com/")) {
    return `${src}?auto=compress&cs=tinysrgb&w=${width}`;
  }
  // Local assets in /public are already sized for the web.
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}
