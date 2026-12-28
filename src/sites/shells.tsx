"use client";

/*
 * Loads one website's stylesheet and fonts around its pages.
 *
 * All websites share the /sites/[slug] route, and Next puts every stylesheet statically reachable from a route into
 * that route. next/dynamic in a client module gives each website its own chunk, so a page downloads only its own
 * website's CSS and fonts. It is server-rendered, so the stylesheet link is in the initial HTML (no unstyled flash).
 */

import dynamic from "next/dynamic";
import type { ComponentType, ReactNode } from "react";

const shells: Record<string, ComponentType<{ children: ReactNode }>> = {
  "restaurant-10": dynamic(() => import("./restaurant-10/shell")),
  "restaurant-09": dynamic(() => import("./restaurant-09/shell")),
  "restaurant-08": dynamic(() => import("./restaurant-08/shell")),
  "restaurant-07": dynamic(() => import("./restaurant-07/shell")),
  "restaurant-06": dynamic(() => import("./restaurant-06/shell")),
  "restaurant-05": dynamic(() => import("./restaurant-05/shell")),
  "restaurant-04": dynamic(() => import("./restaurant-04/shell")),
  "restaurant-03": dynamic(() => import("./restaurant-03/shell")),
  "restaurant-02": dynamic(() => import("./restaurant-02/shell")),
  "restaurant-01": dynamic(() => import("./restaurant-01/shell")),
  "boutique-10": dynamic(() => import("./boutique-10/shell")),
  "boutique-09": dynamic(() => import("./boutique-09/shell")),
  "boutique-08": dynamic(() => import("./boutique-08/shell")),
  "boutique-07": dynamic(() => import("./boutique-07/shell")),
  "boutique-06": dynamic(() => import("./boutique-06/shell")),
  "boutique-05": dynamic(() => import("./boutique-05/shell")),
  "boutique-04": dynamic(() => import("./boutique-04/shell")),
  "boutique-03": dynamic(() => import("./boutique-03/shell")),
  "boutique-02": dynamic(() => import("./boutique-02/shell")),
  "boutique-01": dynamic(() => import("./boutique-01/shell")),
  "gym-10": dynamic(() => import("./gym-10/shell")),
  "gym-09": dynamic(() => import("./gym-09/shell")),
  "gym-08": dynamic(() => import("./gym-08/shell")),
  "gym-07": dynamic(() => import("./gym-07/shell")),
  "gym-06": dynamic(() => import("./gym-06/shell")),
  "gym-05": dynamic(() => import("./gym-05/shell")),
  "gym-04": dynamic(() => import("./gym-04/shell")),
  "gym-03": dynamic(() => import("./gym-03/shell")),
  "gym-02": dynamic(() => import("./gym-02/shell")),
  "gym-01": dynamic(() => import("./gym-01/shell")),
  "auto-workshop-10": dynamic(() => import("./auto-workshop-10/shell")),
  "auto-workshop-09": dynamic(() => import("./auto-workshop-09/shell")),
  "auto-workshop-08": dynamic(() => import("./auto-workshop-08/shell")),
  "auto-workshop-07": dynamic(() => import("./auto-workshop-07/shell")),
  "auto-workshop-06": dynamic(() => import("./auto-workshop-06/shell")),
  "auto-workshop-05": dynamic(() => import("./auto-workshop-05/shell")),
  "auto-workshop-04": dynamic(() => import("./auto-workshop-04/shell")),
  "auto-workshop-03": dynamic(() => import("./auto-workshop-03/shell")),
  "auto-workshop-02": dynamic(() => import("./auto-workshop-02/shell")),
  "auto-workshop-01": dynamic(() => import("./auto-workshop-01/shell")),
  "plumber-10": dynamic(() => import("./plumber-10/shell")),
  "plumber-09": dynamic(() => import("./plumber-09/shell")),
  "plumber-08": dynamic(() => import("./plumber-08/shell")),
  "plumber-07": dynamic(() => import("./plumber-07/shell")),
  "plumber-06": dynamic(() => import("./plumber-06/shell")),
  "plumber-05": dynamic(() => import("./plumber-05/shell")),
  "plumber-04": dynamic(() => import("./plumber-04/shell")),
  "plumber-03": dynamic(() => import("./plumber-03/shell")),
  "plumber-02": dynamic(() => import("./plumber-02/shell")),
  "plumber-01": dynamic(() => import("./plumber-01/shell")),
  "beauty-salon-10": dynamic(() => import("./beauty-salon-10/shell")),
  "beauty-salon-09": dynamic(() => import("./beauty-salon-09/shell")),
  "beauty-salon-08": dynamic(() => import("./beauty-salon-08/shell")),
  "beauty-salon-07": dynamic(() => import("./beauty-salon-07/shell")),
  "beauty-salon-06": dynamic(() => import("./beauty-salon-06/shell")),
  "beauty-salon-05": dynamic(() => import("./beauty-salon-05/shell")),
  "beauty-salon-04": dynamic(() => import("./beauty-salon-04/shell")),
  "beauty-salon-03": dynamic(() => import("./beauty-salon-03/shell")),
  "beauty-salon-02": dynamic(() => import("./beauty-salon-02/shell")),
  "beauty-salon-01": dynamic(() => import("./beauty-salon-01/shell")),
};

export function WebsiteShell({ slug, children }: { slug: string; children: ReactNode }) {
  const Shell = shells[slug];
  return <Shell>{children}</Shell>;
}
