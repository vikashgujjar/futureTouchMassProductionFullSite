import type { Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { RevealObserver } from "@/components/animations/RevealObserver";
import "./gallery.css";

export const viewport: Viewport = {
  themeColor: "#0c0c0d",
};

/** The marketplace: gallery, category pages and the landing-page previews. */
export default function GalleryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`gallery-root ${fontVariables}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      {children}
      <RevealObserver />
    </div>
  );
}
