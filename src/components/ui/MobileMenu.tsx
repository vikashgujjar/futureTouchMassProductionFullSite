"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { cn, vars } from "@/lib/utils";

export type NavLink = { label: string; href: string; current?: boolean };

type Props = {
  links: NavLink[];
  /** Visual style of the open menu. */
  variant?: "drawer" | "fullscreen" | "dropdown" | "sheet";
  buttonClassName?: string;
  panelClassName?: string;
  linkClassName?: string;
  /** Extra content rendered under the links (e.g. CTA, phone number). */
  footer?: ReactNode;
  label?: string;
  /** Show the toggle on all breakpoints (for full-screen navigation concepts). */
  always?: boolean;
  icon?: ReactNode;
};

/**
 * Accessible, animated mobile navigation. Closes on link click and Escape,
 * locks body scroll while open.
 */
export function MobileMenu({
  links,
  variant = "drawer",
  buttonClassName,
  panelClassName,
  linkClassName,
  footer,
  label = "Menu",
  always = false,
  icon,
}: Props) {
  const [open, setOpenState] = useState(false);
  // Stays mounted while it animates out.
  const [closing, setClosing] = useState(false);
  const setOpen = (v: boolean) => {
    setOpenState(v);
    setClosing(!v);
  };

  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(() => setClosing(false), 550);
    return () => clearTimeout(t);
  }, [closing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const position = {
    drawer: "fixed inset-y-0 right-0 w-[min(86vw,380px)]",
    fullscreen: "fixed inset-0",
    dropdown: "absolute left-3 right-3 top-full mt-2 rounded-2xl",
    sheet: "fixed inset-x-0 bottom-0 max-h-[85vh] rounded-t-3xl",
  }[variant];

  return (
    <div className={cn(!always && "lg:hidden", variant === "dropdown" && "static")}>
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : `Open ${label.toLowerCase()}`}
        onClick={() => setOpen(!open)}
        className={cn("relative z-[70] inline-flex items-center gap-2", buttonClassName)}
      >
        {open ? <X className="size-6" aria-hidden /> : (icon ?? <Menu className="size-6" aria-hidden />)}
      </button>
      {(open || closing) && (
        <>
          {variant !== "fullscreen" && variant !== "dropdown" && (
            <div data-open={open} className="ui-panel ui-backdrop fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          )}
          <nav
            aria-label="Mobile"
            data-open={open}
            inert={!open}
            className={cn("ui-panel", `ui-${variant}`, position, "z-[65] flex flex-col overflow-y-auto p-8", variant === "fullscreen" && "justify-center", panelClassName)}
          >
            <ul className={cn("flex flex-col gap-1", variant === "drawer" && "mt-16")}>
              {links.map((l, i) => (
                <li key={l.href + l.label} className="ui-rise" style={vars({ "--ui-delay": `${0.15 + i * 0.05}s` })}>
                  <Link href={l.href} onClick={() => setOpen(false)} aria-current={l.current ? "page" : undefined} className={cn("block py-2", linkClassName)}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            {footer && <div className="mt-8" onClick={() => setOpen(false)}>{footer}</div>}
          </nav>
        </>
      )}
    </div>
  );
}
