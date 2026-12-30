import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Canvas Art Studio: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("academy-05");
export const to = sitePaths("academy-05");

export const info: SiteInfo = {
  business: "Canvas Art Studio",
  legalName: "Canvas Art Studio",
  industry: "coaching-academies",
  address: "2nd floor, 14 Besant Avenue, Adyar, Chennai 600020",
  city: "Chennai",
  phone: "+91 98402 31175",
  email: "hello@canvasartstudio.in",
  hours: [["Tue – Fri", "11 am – 9 pm"], ["Sat – Sun", "9 am – 7 pm"], ["Monday", "Closed"]],
  updated: "1 December 2026",
  deposit: "Workshops are paid when you book. Term courses are paid at the start of the term. All materials are included.",
};

export const links = [
  { label: "Classes & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "watercolour",
    name: "Watercolour",
    tag: "₹1,800 · 3 hours",
    photo: p.gallery[2],
    line: "Washes, layering and loose florals, from your very first stroke.",
    lead: "A relaxed three-hour Saturday workshop: washes, wet-on-wet, layering and a loose floral to take home. Paper, paints and brushes are all provided.",
    facts: [["Price", "₹1,800"], ["When", "Saturday, 10 am"], ["Length", "3 hours"], ["Materials", "Included"]],
    faq: [["I can't draw. Is that okay?", "Completely. We start with shapes and colour."]],
  },
  {
    slug: "acrylics",
    name: "Acrylics",
    tag: "₹2,200 · 2.5 hours",
    photo: p.gallery[1],
    line: "Acrylic pour nights and canvas painting.",
    lead: "Our Friday acrylic pour night is a favourite: pour, tilt and swirl your own abstract canvas. We also run term courses in acrylic painting on canvas boards.",
    facts: [["Price", "₹2,200"], ["When", "Friday, 7 pm"], ["Length", "2.5 hours"], ["Take home", "Your canvas"]],
    faq: [["Will my clothes get messy?", "Aprons provided, but wear something old."]],
  },
  {
    slug: "sketching",
    name: "Sketching & life drawing",
    tag: "₹1,200 · 2 hours",
    photo: p.tall,
    line: "Pencil and charcoal, with a clothed life model for adults.",
    lead: "Learn to look: pencil and charcoal sketching for beginners, and a Wednesday evening life-drawing session for adults with a clothed model.",
    facts: [["Price", "₹1,200"], ["When", "Wednesday, 7 pm"], ["Length", "2 hours"], ["Ages", "Adults"]],
    faq: [["Is the model clothed?", "Yes, always."]],
  },
  {
    slug: "clay",
    name: "Clay",
    tag: "Family clay days",
    photo: p.s.art,
    line: "Hand-building with air-dry clay, for adults and families.",
    lead: "Hand-building with air-dry clay: pinch pots, coil vases and small sculptures. Our Sunday family clay days are great for parents and kids together.",
    facts: [["Format", "Workshops and family days"], ["When", "Sundays"], ["Materials", "Clay, tools and apron"], ["Ready", "One week later"]],
    faq: [["When can I collect my piece?", "Clay pieces are ready to collect a week later."]],
  },
  {
    slug: "kids-club",
    name: "Little artists club",
    tag: "₹5,400 / term",
    photo: p.gallery[0],
    line: "A new medium every month, for ages 5 to 12.",
    lead: "Our Saturday club for children aged 5 to 12 tries a new medium every month: paint, clay, print and collage. At most ten kids, two teachers and a term-end exhibition with real frames.",
    facts: [["Fee", "₹5,400 per 8-week term"], ["Ages", "5 to 12"], ["Class size", "Max 10, two teachers"], ["Ends with", "Exhibition for parents"]],
    faq: [["Can my child join mid-term?", "Yes, fees are pro-rated."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Classes": [["I can't draw at all. Is that okay?", "Completely. Most of our adult students hadn't held a brush since school. We start with shapes and colour, not talent."], ["Can I take my artwork home?", "Always. Paintings dry by the end of class; clay pieces are ready to collect a week later."]],
  "Kids": [["Do you host birthday parties?", "Yes, two-hour art parties for up to 15 kids, with all materials and a take-home canvas."]],
  "Materials": [["Do I need to bring anything?", "No, all materials and aprons are provided."]],
};
