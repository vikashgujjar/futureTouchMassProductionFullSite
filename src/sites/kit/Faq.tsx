import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Questions and answers as native <details> elements sharing a name, so opening one closes the others, with no
 * JavaScript. Styled by each website through the class props; `icon` is rotated 45° while open (use a plus).
 */
export function Faq({
  name,
  items,
  className,
  itemClassName,
  summaryClassName,
  answerClassName,
  icon,
  number,
}: {
  name: string;
  items: readonly (readonly [string, string])[];
  className?: string;
  itemClassName?: string;
  summaryClassName?: string;
  answerClassName?: string;
  icon?: ReactNode;
  number?: (i: number) => ReactNode;
}) {
  return (
    <div className={className}>
      {items.map(([q, a], i) => (
        <details key={q} name={name} className={cn("faq", itemClassName)}>
          <summary className={cn("flex items-start justify-between gap-6", summaryClassName)}>
            <span className="flex gap-4">
              {number && <span aria-hidden>{number(i)}</span>}
              <span>{q}</span>
            </span>
            {icon && <span className="faq-icon shrink-0" aria-hidden>{icon}</span>}
          </summary>
          <div className={answerClassName}>{a}</div>
        </details>
      ))}
    </div>
  );
}
