"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * A menu link that closes its popover when followed. Next keeps the previous page mounted (hidden) for instant back
 * navigation, so an open popover would otherwise stay on screen over the new page.
 */
export function MenuLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        (e.currentTarget.closest("[popover]") as HTMLElement | null)?.hidePopover();
        props.onClick?.(e);
      }}
    />
  );
}
