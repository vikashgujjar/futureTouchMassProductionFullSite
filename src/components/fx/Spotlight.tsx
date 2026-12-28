"use client";

import type { CSSProperties, ReactNode } from "react";

/**
 * Tracks the pointer as --mx/--my on itself, for `.fx-spot-layer` masks and glows inside.
 * Until a mouse arrives (or on touch) the light wanders on its own; see .fx-spot.
 * Writes styles straight to the node, so moving the mouse never re-renders React.
 */
export function Spotlight({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={`fx-spot ${className ?? ""}`}
      style={style}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.dataset.live = "";
        el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      }}
      onPointerLeave={(e) => {
        const el = e.currentTarget;
        delete el.dataset.live;
        el.style.removeProperty("--mx");
        el.style.removeProperty("--my");
      }}
    >
      {children}
    </div>
  );
}
