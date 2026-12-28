"use client";

import { Plus } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = { title: ReactNode; content: ReactNode; meta?: ReactNode };

/** Single-open accordion. Styling is fully controlled by the caller. */
export function Accordion({
  items,
  className,
  itemClassName,
  buttonClassName,
  panelClassName,
  defaultOpen = 0,
  icon,
  toggleIcon,
}: {
  items: AccordionItem[];
  className?: string;
  itemClassName?: string;
  buttonClassName?: string;
  panelClassName?: string;
  defaultOpen?: number | null;
  icon?: (open: boolean) => ReactNode;
  /** An icon that turns 45° when its item opens. Usable from server components, unlike `icon`. */
  toggleIcon?: ReactNode;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  return (
    <div className={className}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={itemClassName}>
            <h3>
              <button
                type="button"
                id={`${base}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn("flex w-full items-center justify-between gap-4 text-left", buttonClassName)}
              >
                <span className="flex-1">{it.title}</span>
                {it.meta}
                {toggleIcon ? <span className={cn("shrink-0 transition-transform duration-300", isOpen && "rotate-45")}>{toggleIcon}</span> : icon ? icon(isOpen) : <Plus className={cn("size-5 shrink-0 transition-transform duration-300", isOpen && "rotate-45")} aria-hidden />}
              </button>
            </h3>
            <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-b${i}`} data-open={isOpen} inert={!isOpen} className="ui-fold">
              <div>
                <div className={panelClassName}>{it.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export type TabItem = { label: string; content: ReactNode };

/** Accessible tabs with animated active indicator. */
export function Tabs({
  tabs,
  className,
  listClassName,
  tabClassName,
  activeClassName,
  indicatorClassName,
  panelClassName,
}: {
  tabs: TabItem[];
  className?: string;
  listClassName?: string;
  tabClassName?: string;
  activeClassName?: string;
  indicatorClassName?: string;
  panelClassName?: string;
}) {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const indicator = useRef<HTMLSpanElement>(null);
  const from = useRef<DOMRect | null>(null);
  const base = useId();

  const select = (i: number) => {
    from.current = indicator.current?.getBoundingClientRect() ?? null;
    setTouched(true);
    setActive(i);
  };

  // The indicator is re-rendered inside the new tab: slide it over from where it was.
  useLayoutEffect(() => {
    const el = indicator.current;
    const a = from.current;
    if (!el || !a || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = el.getBoundingClientRect();
    const x = a.left + a.width / 2 - b.left - b.width / 2;
    const y = a.top + a.height / 2 - b.top - b.height / 2;
    el.animate(
      [{ translate: `${x}px ${y}px`, scale: `${a.width / b.width} ${a.height / b.height}` }, { translate: "0 0", scale: "1 1" }],
      { duration: 400, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [active]);

  return (
    <div className={className}>
      <div role="tablist" className={cn("flex flex-wrap gap-2", listClassName)}>
        {tabs.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            type="button"
            id={`${base}-t${i}`}
            aria-selected={active === i}
            aria-controls={`${base}-tp${i}`}
            onClick={() => select(i)}
            className={cn("relative isolate", tabClassName, active === i && activeClassName)}
          >
            {active === i && indicatorClassName && (
              <span ref={indicator} className={cn("absolute inset-0 -z-10", indicatorClassName)} />
            )}
            {t.label}
          </button>
        ))}
      </div>
      <div
        key={active}
        role="tabpanel"
        id={`${base}-tp${active}`}
        aria-labelledby={`${base}-t${active}`}
        className={cn(touched && "ui-rise", panelClassName)}
      >
        {tabs[active].content}
      </div>
    </div>
  );
}
