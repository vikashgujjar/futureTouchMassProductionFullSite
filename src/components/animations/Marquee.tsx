import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** CSS-only infinite marquee (paused for reduced-motion users by the global rule). */
export function Marquee({
  children,
  className,
  trackClassName,
  reverse = false,
  speed = 38,
}: {
  children: ReactNode;
  className?: string;
  trackClassName?: string;
  reverse?: boolean;
  speed?: number;
}) {
  return (
    <div className={cn("flex overflow-hidden", className)}>
      <div
        className={cn("flex w-max shrink-0", reverse ? "animate-marquee-rev" : "animate-marquee", trackClassName)}
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
