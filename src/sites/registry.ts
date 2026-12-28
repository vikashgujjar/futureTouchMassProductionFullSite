import "server-only";
import type { SiteModule } from "@/types/site";

/**
 * Every full website, each in its own folder with its own design, fonts and stylesheet: src/sites/<slug>/.
 * A website shares its business (name, services, team, photos) with its landing page in src/templates, never its UI.
 */
const websites: Record<string, () => Promise<{ default: SiteModule }>> = {
  "restaurant-10": () => import("./restaurant-10/site"),
  "restaurant-09": () => import("./restaurant-09/site"),
  "restaurant-08": () => import("./restaurant-08/site"),
  "restaurant-07": () => import("./restaurant-07/site"),
  "restaurant-06": () => import("./restaurant-06/site"),
  "restaurant-05": () => import("./restaurant-05/site"),
  "restaurant-04": () => import("./restaurant-04/site"),
  "restaurant-03": () => import("./restaurant-03/site"),
  "restaurant-02": () => import("./restaurant-02/site"),
  "restaurant-01": () => import("./restaurant-01/site"),
  "boutique-10": () => import("./boutique-10/site"),
  "boutique-09": () => import("./boutique-09/site"),
  "boutique-08": () => import("./boutique-08/site"),
  "boutique-07": () => import("./boutique-07/site"),
  "boutique-06": () => import("./boutique-06/site"),
  "boutique-05": () => import("./boutique-05/site"),
  "boutique-04": () => import("./boutique-04/site"),
  "boutique-03": () => import("./boutique-03/site"),
  "boutique-02": () => import("./boutique-02/site"),
  "boutique-01": () => import("./boutique-01/site"),
  "gym-10": () => import("./gym-10/site"),
  "gym-09": () => import("./gym-09/site"),
  "gym-08": () => import("./gym-08/site"),
  "gym-07": () => import("./gym-07/site"),
  "gym-06": () => import("./gym-06/site"),
  "gym-05": () => import("./gym-05/site"),
  "gym-04": () => import("./gym-04/site"),
  "gym-03": () => import("./gym-03/site"),
  "gym-02": () => import("./gym-02/site"),
  "gym-01": () => import("./gym-01/site"),
  "auto-workshop-10": () => import("./auto-workshop-10/site"),
  "auto-workshop-09": () => import("./auto-workshop-09/site"),
  "auto-workshop-08": () => import("./auto-workshop-08/site"),
  "auto-workshop-07": () => import("./auto-workshop-07/site"),
  "auto-workshop-06": () => import("./auto-workshop-06/site"),
  "auto-workshop-05": () => import("./auto-workshop-05/site"),
  "auto-workshop-04": () => import("./auto-workshop-04/site"),
  "auto-workshop-03": () => import("./auto-workshop-03/site"),
  "auto-workshop-02": () => import("./auto-workshop-02/site"),
  "auto-workshop-01": () => import("./auto-workshop-01/site"),
  "plumber-10": () => import("./plumber-10/site"),
  "plumber-09": () => import("./plumber-09/site"),
  "plumber-08": () => import("./plumber-08/site"),
  "plumber-07": () => import("./plumber-07/site"),
  "plumber-06": () => import("./plumber-06/site"),
  "plumber-05": () => import("./plumber-05/site"),
  "plumber-04": () => import("./plumber-04/site"),
  "plumber-03": () => import("./plumber-03/site"),
  "plumber-02": () => import("./plumber-02/site"),
  "plumber-01": () => import("./plumber-01/site"),
  "beauty-salon-10": () => import("./beauty-salon-10/site"),
  "beauty-salon-09": () => import("./beauty-salon-09/site"),
  "beauty-salon-08": () => import("./beauty-salon-08/site"),
  "beauty-salon-07": () => import("./beauty-salon-07/site"),
  "beauty-salon-06": () => import("./beauty-salon-06/site"),
  "beauty-salon-05": () => import("./beauty-salon-05/site"),
  "beauty-salon-04": () => import("./beauty-salon-04/site"),
  "beauty-salon-03": () => import("./beauty-salon-03/site"),
  "beauty-salon-02": () => import("./beauty-salon-02/site"),
  "beauty-salon-01": () => import("./beauty-salon-01/site"),
};

export async function loadWebsite(slug: string): Promise<SiteModule | null> {
  return websites[slug] ? (await websites[slug]()).default : null;
}

export const websiteSlugs = () => Object.keys(websites);
