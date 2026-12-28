"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

/** Animated number that counts up when scrolled into view. */
export function CountUp({ to, suffix = "", prefix = "", duration = 1.8, className }: { to: number; suffix?: string; prefix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    // Written straight to the DOM: no React render per frame.
    const show = (v: number) => {
      el.textContent = prefix + (Number.isInteger(to) ? Math.round(v).toLocaleString("en-IN") : v.toFixed(1)) + suffix;
    };
    const run = () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return show(to);
      let start = 0;
      const tick = (now: number) => {
        start ||= now;
        const p = Math.min((now - start) / (duration * 1000), 1);
        show(to * (1 - (1 - p) ** 3));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      run();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {`${prefix}${Number.isInteger(to) ? "0" : "0.0"}${suffix}`}
    </span>
  );
}

/** Hover-tilt card (3D). */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const tilt = (el: HTMLElement, x: number, y: number) => {
    el.style.setProperty("--rx", `${x}deg`);
    el.style.setProperty("--ry", `${y}deg`);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = e.currentTarget.getBoundingClientRect();
    tilt(e.currentTarget, ((e.clientY - b.top) / b.height - 0.5) * -8, ((e.clientX - b.left) / b.width - 0.5) * 8);
  };
  return (
    <div className={`ui-tilt ${className ?? ""}`} onPointerMove={onMove} onPointerLeave={(e) => tilt(e.currentTarget, 0, 0)}>
      {children}
    </div>
  );
}
