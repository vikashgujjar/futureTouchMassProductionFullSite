import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MenuLink } from "./MenuLink";

export type NavLink = { label: string; href: string; key: string };

/**
 * A full-screen mobile menu built on the native popover attribute: it opens, closes on Escape and traps nothing,
 * with almost no JavaScript (only its links close it, see MenuLink). Each website styles it through the class props.
 */
export function Menu({
  id,
  links,
  current,
  button,
  buttonClassName,
  panelClassName,
  linkClassName,
  currentClassName,
  closeClassName,
  closeLabel = "Close",
  top,
  bottom,
}: {
  id: string;
  links: NavLink[];
  current: string;
  /** Content of the open button (an icon or a word). */
  button: ReactNode;
  buttonClassName?: string;
  panelClassName?: string;
  linkClassName?: string;
  currentClassName?: string;
  closeClassName?: string;
  closeLabel?: ReactNode;
  /** Shown above the links (a logo) and below them (contact details). */
  top?: ReactNode;
  bottom?: ReactNode;
}) {
  return (
    <>
      <button type="button" popoverTarget={id} className={buttonClassName} aria-label="Open menu">
        {button}
      </button>
      <div id={id} popover="auto" className={cn("menu", panelClassName)}>
        <div className="flex min-h-full flex-col">
          <div className="flex items-center justify-between gap-4">
            <div>{top}</div>
            <button type="button" popoverTarget={id} popoverTargetAction="hide" className={closeClassName}>
              {closeLabel}
            </button>
          </div>
          <nav aria-label="Main" className="my-auto py-10">
            <ul>
              {links.map((l, i) => (
                <li key={l.href} className="menu-item" style={{ "--i": i } as CSSProperties}>
                  <MenuLink href={l.href} aria-current={l.key === current ? "page" : undefined} className={cn(linkClassName, l.key === current && currentClassName)}>
                    {l.label}
                  </MenuLink>
                </li>
              ))}
            </ul>
          </nav>
          {bottom && <div className="menu-item" style={{ "--i": links.length } as CSSProperties}>{bottom}</div>}
        </div>
      </div>
    </>
  );
}
