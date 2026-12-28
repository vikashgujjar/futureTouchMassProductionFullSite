import type { CSSProperties, ReactNode } from "react";
import { cn, vars } from "@/lib/utils";

/*
 * Motion helpers for the templates. Everything here is server-rendered markup + CSS (styles/ui.css) and adds no
 * JavaScript; the two that need the browser live in ./Interactive.
 */
export { CountUp, Tilt } from "./Interactive";

/**
 * Moves its children vertically as the element scrolls through the viewport.
 * The container must be positioned (absolute/relative) and sized by the caller;
 * the moving layer is over-sized by `offset` so edges never show.
 */
export function Parallax({ children, offset = 80, className }: { children: ReactNode; offset?: number; className?: string }) {
  return (
    <div className={cn("fx-frame overflow-clip", className)}>
      <div className="fx-parallax absolute inset-x-0" style={{ top: -offset, bottom: -offset, ...vars({ "--fx-by": `${offset}px` }) }}>
        {children}
      </div>
    </div>
  );
}

/** Slowly zooms an image as the section scrolls (Ken Burns on scroll). */
export function ScrollZoom({ children, className, from = 1.15, to = 1 }: { children: ReactNode; className?: string; from?: number; to?: number }) {
  return (
    <div className={cn("fx-frame", className)}>
      <div className="fx-scroll-zoom h-full w-full" style={vars({ "--fx-from": `${from}`, "--fx-to": `${to}` })}>
        {children}
      </div>
    </div>
  );
}

/** Element that gently floats up and down (used for badges/stickers). */
export function Float({ children, className, amplitude = 10, duration = 5 }: { children: ReactNode; className?: string; amplitude?: number; duration?: number }) {
  return (
    <div className={cn("ui-float", className)} style={vars({ "--ui-y": `${-amplitude}px`, "--ui-t": `${duration}s` })}>
      {children}
    </div>
  );
}

/**
 * Word-by-word headline reveal: each word slides up inside a mask. Pure CSS (see the
 * "Reveal system" in app/(gallery)/gallery.css), so the headline paints with the HTML instead of
 * waiting for JavaScript.
 */
export function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text} role="text" data-rv-root="" suppressHydrationWarning>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pt-[0.1em] pb-[0.24em] -mt-[0.1em] -mb-[0.16em] align-bottom" aria-hidden>
          <span className={`rv rv-word inline-block ${wordClassName ?? ""}`} style={{ "--rv-delay": `${delay + i * stagger}s` } as CSSProperties}>
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
