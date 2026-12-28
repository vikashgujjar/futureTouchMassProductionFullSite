import "server-only";
import { hasWebsite } from "@/data/site-pages";
import { categories, categoryBySlug } from "@/data/categories";
import { templates } from "@/data/templates";
import { getPhotos, getThumb } from "@/lib/images";
import { hasTemplate } from "@/lib/template-registry";
import type { CardData } from "@/components/gallery/TemplateCard";
import type { CategorySlug } from "@/types/template";

export function getCards(category?: CategorySlug): CardData[] {
  return templates
    .filter((t) => !category || t.category === category)
    .map((t) => ({
      ...t,
      thumb: getThumb(t.slug),
      categoryName: categoryBySlug.get(t.category)!.shortName,
      built: hasTemplate(t.slug),
      website: hasWebsite(t.slug),
    }));
}

export function getCategoryCovers() {
  return categories.map((category) => ({
    category,
    cover: getPhotos(`${category.prefix}-01`).hero,
    count: templates.filter((t) => t.category === category.slug).length,
  }));
}

export const filterOptions = categories.map((c) => ({ slug: c.slug, label: c.shortName }));
