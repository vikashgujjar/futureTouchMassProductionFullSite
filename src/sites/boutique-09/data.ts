import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Atelier Rue: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("boutique-09");
export const to = sitePaths("boutique-09");

export const info: SiteInfo = {
  business: "Atelier Rue",
  legalName: "Atelier Rue",
  industry: "boutiques",
  address: "Lane 6, Koregaon Park, Pune 411001",
  city: "Pune",
  phone: "+91 20 2615 4090",
  email: "bonjour@atelierrue.in",
  hours: [["Mardi – Dimanche", "11h – 20h"], ["Lundi", "Fermé"], ["Stylisme privé", "Weekday mornings, by appointment"]],
  updated: "1 December 2026",
  deposit: "Orders are paid in full at checkout or in the boutique. Private styling sessions need no deposit.",
};

export const links = [
  { label: "La boutique", href: to.services, key: "services" },
  { label: "La maison", href: to.about, key: "about" },
  { label: "Questions", href: to.faq, key: "faq" },
  { label: "Rendez-vous", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  en: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "les-essentiels",
    name: "Les essentiels",
    en: "The essentials",
    photo: p.gallery[1],
    line: "The trench, the marinière, the white shirt: pieces for twenty years.",
    lead: "The five pieces every Atelier Rue wardrobe starts with, cut in Pune and made to be worn for twenty years: a cotton-gabardine trench, a heavy-jersey Breton stripe, a poplin shirt with mother-of-pearl buttons, high-waisted wool-crepe trousers and nappa ballerinas made in Agra.",
    facts: [["Pieces", "Five"], ["From", "₹3,900"], ["Sizing", "French, true to size"], ["Made in", "Pune & Agra"]],
    faq: [
      ["Are the essentials always in stock?", "Yes. They don't change with the seasons, only the colours do, occasionally."],
      ["How should I care for the trench?", "Dry-clean once a season; brush off dust between wears."],
    ],
  },
  {
    slug: "automne-hiver-2026",
    name: "Automne – Hiver 2026",
    en: "The autumn–winter collection",
    photo: p.tall,
    line: "Camel wool, cashmere knits, the perfect blazer, black tailoring.",
    lead: "Four small collections a year, released on the first of the month. Autumn arrives in September with camel wool, cashmere knits and the perfect blazer; winter follows in December with double-faced coats, merino rollnecks and black tailoring.",
    facts: [["Released", "1 Sept & 1 Dec"], ["Cloth", "Wool, cashmere, merino"], ["Runs", "Small"], ["Lookbook", "Seven looks"]],
    faq: [
      ["Will pieces come back?", "Rarely. Collections are small; if you love something, don't wait."],
      ["Is wool too warm for Pune?", "We choose light wools and crepes; most are comfortable from October to February."],
    ],
  },
  {
    slug: "l-homme",
    name: "L'homme",
    en: "Menswear",
    photo: p.s.menswear,
    line: "Overshirts, straight trousers and quiet tailoring for him.",
    lead: "A short menswear line in the same spirit: camel overshirts, poplin shirts, straight wool trousers, Breton stripes and a navy blazer, cut a little relaxed, with French sizing.",
    facts: [["Pieces", "Shirts to blazers"], ["Fit", "Slightly relaxed"], ["Sizing", "French"], ["Made in", "Pune"]],
    faq: [
      ["How does French sizing compare?", "A French 48 is roughly an Indian 38 jacket. Each page lists flat measurements in cm."],
      ["Can I book styling for him?", "Yes, private styling is open to everyone."],
    ],
  },
  {
    slug: "stylisme-prive",
    name: "Stylisme privé",
    en: "Private styling",
    photo: p.team[0],
    line: "One hour in the boutique before it opens, free with any purchase.",
    lead: "On weekday mornings, before the doors open at 11h, we close the boutique for you: one hour to try everything, with a stylist who will tell you honestly what works. It's free with any purchase, and coffee is included.",
    facts: [["Length", "One hour"], ["When", "Weekday mornings"], ["Cost", "Free with any purchase"], ["Includes", "Coffee & honesty"]],
    faq: [
      ["What if I don't buy anything?", "Then it's simply a nice morning. We don't charge for sessions."],
      ["Can I bring a friend?", "Of course; one or two is perfect."],
    ],
  },
  {
    slug: "retouches",
    name: "Retouches",
    en: "Alterations",
    photo: p.cta,
    line: "Hems, sleeves and waists adjusted in our workroom upstairs.",
    lead: "Trouser hems and sleeve lengths are adjusted free on anything bought from us, usually within three days, by the same workroom that makes the clothes. Other alterations are quoted when you try the piece on.",
    facts: [["Hems & sleeves", "Free on our pieces"], ["Ready in", "About 3 days"], ["Workroom", "Upstairs"], ["Other changes", "Quoted on fitting"]],
    faq: [
      ["Can I return an altered piece?", "Altered pieces can't be returned, so we'll pin it on you first and make sure you're happy."],
      ["Do you alter clothes bought elsewhere?", "Not at the moment; our workroom is busy enough with our own."],
    ],
  },
];

export const receipt: [string, string, string][] = [
  ["Trench « Rive Gauche »", "Cotton gabardine", "₹14,500"],
  ["Marinière", "Breton stripe, heavy jersey", "₹3,900"],
  ["Chemise blanche", "Poplin, mother-of-pearl buttons", "₹5,200"],
  ["Pantalon droit", "Wool crepe, high waist", "₹6,800"],
  ["Ballerines", "Nappa leather, Agra-made", "₹7,400"],
];

export const seasons: [string, string, string, string][] = [
  ["Printemps", "Mars", "Trench coats, striped marinières and soft cotton shirts.", "#2f5d3a"],
  ["Été", "Juin", "Linen dresses, wide trousers and woven espadrilles.", "#d9a400"],
  ["Automne", "Septembre", "Camel wool, cashmere knits and the perfect blazer.", "#b4532a"],
  ["Hiver", "Décembre", "Double-faced coats, merino rollnecks and black tailoring.", "#1c2b4a"],
];

export const looks: [string, string, PhotoData][] = [
  ["01", "Le t-shirt blanc", p.s.dresses],
  ["02", "Robe fleurie", p.gallery[2]],
  ["03", "Chemise camel", p.gallery[1]],
  ["04", "Résille noire", p.gallery[0]],
  ["07", "La chemise verte", p.tall],
];

export const faq: Record<string, [string, string][]> = {
  "Tailles": [
    ["How do your sizes run?", "French sizing, true to size. Each product page lists flat measurements in centimetres."],
    ["Can I alter something?", "Trouser hems and sleeve lengths are free on our pieces, usually within three days."],
  ],
  "Livraison & retours": [
    ["Do you ship across India?", "Yes, free shipping over ₹5,000, delivered in 3–5 working days in a reusable garment bag."],
    ["Can I return something?", "Yes, unworn with tags, within 7 days of delivery, for an exchange or refund. Altered pieces can't be returned."],
  ],
  "La boutique": [
    ["Can I book a private styling?", "Our boutique offers one-hour private sessions on weekday mornings, free with any purchase."],
    ["When are you open?", "Tuesday to Sunday, 11h to 20h. Closed on Mondays."],
  ],
};
