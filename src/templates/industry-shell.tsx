"use client";

/*
 * Loads one industry's stylesheet and fonts around its template.
 *
 * All 120 templates share the /templates/[slug] route, and Next puts every stylesheet statically reachable from a route
 * into that route: imported directly, each page would download the CSS of all 120. next/dynamic in a client module gives
 * each industry its own chunk. It is server-rendered, so the stylesheet link is in the initial HTML (no unstyled flash).
 */

import dynamic from "next/dynamic";
import type { ComponentType, ReactNode } from "react";
import type { CategorySlug } from "@/types/template";

const shells: Record<CategorySlug, ComponentType<{ children: ReactNode }>> = {
  "b2b-industrial": dynamic(() => import("./b2b-industrial/shell")),
  "beauty-salons": dynamic(() => import("./beauty-salons/shell")),
  boutiques: dynamic(() => import("./boutiques/shell")),
  "car-rentals": dynamic(() => import("./car-rentals/shell")),
  "car-workshops": dynamic(() => import("./car-workshops/shell")),
  clinics: dynamic(() => import("./clinics/shell")),
  "coaching-academies": dynamic(() => import("./coaching-academies/shell")),
  "gyms-fitness": dynamic(() => import("./gyms-fitness/shell")),
  "home-services": dynamic(() => import("./home-services/shell")),
  "plumbers-electricians": dynamic(() => import("./plumbers-electricians/shell")),
  "professional-services": dynamic(() => import("./professional-services/shell")),
  restaurants: dynamic(() => import("./restaurants/shell")),
};

export function IndustryShell({ industry, children }: { industry: CategorySlug; children: ReactNode }) {
  const Shell = shells[industry];
  return <Shell>{children}</Shell>;
}
