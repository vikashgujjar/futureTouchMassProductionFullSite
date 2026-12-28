import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * Entrance animations rendered as plain markup + CSS (see "Reveal system" in app/(gallery)/gallery.css).
 * These are server components: content is visible from the first paint and nothing here
 * needs hydrating. <RevealObserver> (mounted once in the root layout) replays the
 * animation for elements that start below the fold as they scroll into view.
 */

export type RevealVariant =
  | "up"
  | "down"
  | "left"
  | "right"
  | "fade"
  | "scale"
  | "blur"
  | "clip"
  | "clip-x"
  | "rotate"
  | "skew";

type RevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span" | "figure" | "header" | "footer";
  /** Kept for API compatibility; visibility is decided by RevealObserver. */
  amount?: number;
};

const timing = (delay: number, duration?: number): CSSProperties | undefined => {
  if (!delay && duration === undefined) return undefined;
  const vars: Record<string, string> = {};
  if (delay) vars["--rv-delay"] = `${delay}s`;
  if (duration !== undefined) vars["--rv-dur"] = `${duration}s`;
  return vars as CSSProperties;
};

/**
 * `suppressHydrationWarning`: RevealObserver adds data-rv, sometimes before React has finished hydrating.
 *
 * Scroll-triggered entrance animation. Honours prefers-reduced-motion (global CSS rule).
 *
 * Clip variants clip an inner full-size layer so the outer element (which receives
 * `className`) keeps its box. Use clip variants around media.
 */
export function Reveal({ children, variant = "up", delay = 0, duration, className, as = "div" }: RevealProps) {
  const Comp = as;
  if (variant === "clip" || variant === "clip-x") {
    const Inner = as === "span" ? "span" : "div";
    return (
      <Comp className={className} data-rv-root="" suppressHydrationWarning>
        <Inner className={`rv rv-${variant} block h-full w-full`} style={timing(delay, duration)}>
          {children}
        </Inner>
      </Comp>
    );
  }
  return (
    <Comp className={cn("rv", `rv-${variant}`, className)} style={timing(delay, duration)} data-rv-root="" suppressHydrationWarning>
      {children}
    </Comp>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol" | "section";
};

/** Parent that staggers the entrance of its `StaggerItem` children. */
export function Stagger({ children, className, stagger = 0.1, delay = 0, as = "div" }: StaggerProps) {
  const Comp = as;
  const style = { "--rv-step": `${stagger}s`, "--rv-base": `${delay}s` } as CSSProperties;
  return (
    <Comp className={cn("rv-stagger", className)} style={style} data-rv-root="" suppressHydrationWarning>
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  variant = "up",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  as?: "div" | "li" | "article";
}) {
  const Comp = as;
  return (
    <Comp className={cn("rv", `rv-${variant}`, className)} style={{ "--rv-dur": "0.8s" } as CSSProperties}>
      {children}
    </Comp>
  );
}
