import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Patisserie Lune: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("restaurant-10");
export const to = sitePaths("restaurant-10");

export const info: SiteInfo = {
  business: "Patisserie Lune",
  legalName: "Patisserie Lune",
  industry: "restaurants",
  address: "Lane 5, Koregaon Park, Pune 411001",
  city: "Pune",
  phone: "+91 20 2615 7788",
  email: "bonjour@patisserielune.in",
  hours: [["Tuesday – Sunday", "8 am – 8 pm"], ["Croissants out", "8 am"], ["Afternoon tea", "Weekends, 3 – 6 pm"]],
  updated: "1 December 2026",
  deposit: "Celebration and custom cakes are paid in full when we confirm your order. Classes are paid when you book.",
};

export const links = [
  { label: "Cakes & classes", href: to.services, key: "services" },
  { label: "Our kitchen", href: to.about, key: "about" },
  { label: "Petites questions", href: to.faq, key: "faq" },
  { label: "Pre-order", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  fr: string;
  tint: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "celebration-cakes",
    name: "Celebration cakes",
    fr: "Les gâteaux",
    tint: "#f2b8c6",
    photo: p.gallery[2],
    line: "Five cakes from our menu, 48 hours' notice, eggless versions of every one.",
    lead: "Five cakes from our menu, made to order with 48 hours' notice: Lune Signature, Chocolat Noir and Fraisier by the kilo, Mangue Passion and Earl Grey Pear in 6-inch rounds. Every cake has an eggless version at no extra cost, and we'll pipe a message of up to 30 characters.",
    facts: [["Notice", "48 hours"], ["Eggless", "Every cake, no extra cost"], ["From", "₹1,650"], ["Message", "Up to 30 characters"]],
    faq: [
      ["How many does 1 kg serve?", "About ten; 2 kg serves about twenty."],
      ["Can I collect early in the morning?", "From 8 am, when we open."],
    ],
  },
  {
    slug: "custom-tiered",
    name: "Custom & tiered cakes",
    fr: "Sur mesure",
    tint: "#c9a25a",
    photo: p.gallery[5],
    line: "Tiered and sculpted cakes, designed with you, delivered and set up.",
    lead: "Tiered wedding cakes, sculpted birthday cakes and anything you can sketch on a napkin. We design it with you over a tasting, and our team delivers and sets it up. Please allow two weeks.",
    facts: [["Notice", "Two weeks"], ["Tasting", "Included"], ["Delivery", "Delivered & set up"], ["Eggless", "Available"]],
    faq: [
      ["Do you do sugar flowers?", "Yes, and fresh edible flowers in season."],
      ["Can you match a colour?", "Bring a swatch or photo and we'll match it."],
    ],
  },
  {
    slug: "boxes-and-gifts",
    name: "Boxes & gifts",
    fr: "Les coffrets",
    tint: "#b9d4a0",
    photo: p.gallery[0],
    line: "Macaron and viennoiserie boxes, and wedding favours with a name tag.",
    lead: "Our gift boxes: twelve macarons in rose, pistachio, salted caramel, yuzu and more; six pieces of viennoiserie (croissants, pain au chocolat and almond croissant); and mini macaron boxes as wedding favours, tied with ribbon and a name tag.",
    facts: [["Macaron box (12)", "₹1,080"], ["Viennoiserie box (6)", "₹720"], ["Wedding favours", "From ₹180 / box"], ["Delivery", "Chilled van, ₹250"]],
    faq: [
      ["How long do macarons keep?", "Three days in the fridge; bring them to room temperature before eating."],
      ["Is there a minimum for favours?", "Fifty boxes, with a week's notice."],
    ],
  },
  {
    slug: "afternoon-tea",
    name: "Afternoon tea",
    fr: "Le salon de thé",
    tint: "#e8d4f0",
    photo: p.about,
    line: "Six pastries, scones, sandwiches and a pot of tea each, for two, ₹1,950.",
    lead: "Under the arched windows on weekend afternoons: six pastries, two scones, finger sandwiches and a pot of tea each, perhaps a Darjeeling first flush, served for two between 3 and 6 pm.",
    facts: [["For two", "₹1,950"], ["When", "Sat & Sun, 3 – 6 pm"], ["Includes", "6 pastries, 2 scones, sandwiches"], ["Tea", "A pot each"]],
    faq: [
      ["Do I need to book?", "Yes, it's worth it at the weekend."],
      ["Can it be eggless?", "Tell us when you book and we'll make the pastries eggless."],
    ],
  },
  {
    slug: "baking-classes",
    name: "Baking classes",
    fr: "L'école",
    tint: "#f3d9a4",
    photo: p.hero,
    line: "Macarons, croissants by hand, and kids' cupcakes, from ₹1,800.",
    lead: "Small classes in our kitchen: macarons on Saturday mornings (shells, feet and three fillings; take home a box of twelve), croissants on Sunday mornings (lamination by hand, from détrempe to golden bake), and cupcakes for children aged 6 to 12 on Saturday afternoons.",
    facts: [["Macarons", "Sat 11:00 · 3 h · ₹3,800"], ["Croissants", "Sun 9:00 · 4 h · ₹4,500"], ["Kids' cupcakes", "Sat 15:00 · 2 h · ₹1,800"], ["Group", "Up to 8"]],
    faq: [
      ["Do I need experience?", "None at all; aprons and ingredients are included."],
      ["Can I cancel?", "Move or cancel up to 48 hours before for a full refund."],
    ],
  },
];

/* Cake picker: id, name, description, price, layers bottom → top. */
export const cakes: [string, string, string, string, string[]][] = [
  ["signature", "Lune Signature", "Pistachio sponge, rose crémeux, raspberry", "1 kg · ₹2,400", ["#b9d4a0", "#f2b8c6", "#b9d4a0", "#c2334d"]],
  ["noir", "Chocolat Noir", "70% Belgian chocolate, hazelnut praline", "1 kg · ₹2,200", ["#b07a45", "#4a2a1f", "#2b1712", "#1c0f0b"]],
  ["fraisier", "Fraisier", "Fresh Mahabaleshwar strawberries, vanilla mousseline", "1 kg · ₹2,600", ["#f1d9a0", "#fbeed2", "#f1d9a0", "#f6a6b2"]],
  ["mangue", "Mangue Passion", "Alphonso mango, passionfruit, coconut dacquoise", "6\" · ₹1,650", ["#f3ead6", "#f6b632", "#f2c94c", "#f39c12"]],
  ["earlgrey", "Earl Grey Pear", "Bergamot mousse, poached pear, almond sablé", "6\" · ₹1,750", ["#d9b37c", "#ecdfa8", "#e9e1d0", "#c9b98f"]],
];

export const vitrine: [string, string][] = [
  ["Macarons", "₹90 each"],
  ["Cinnamon rolls", "₹220"],
  ["Breads & viennoiserie", "from ₹160"],
  ["Gâteau slices", "₹340"],
];

export const faq: Record<string, [string, string][]> = {
  "Cakes": [
    ["How early should I order a celebration cake?", "48 hours for our menu cakes, and two weeks for custom tiered or sculpted cakes."],
    ["Do you make eggless cakes?", "Every cake on the menu has an eggless version at no extra cost. Just choose it when you order."],
    ["Can I cancel a cake order?", "Up to 24 hours before collection for menu cakes; custom cakes can't be cancelled once we've started."],
  ],
  "Delivery & collection": [
    ["Do you deliver?", "Yes, in a chilled van across Pune for ₹250. Tiered cakes are delivered and set up by our team."],
    ["When can I collect?", "Tuesday to Sunday, 8 am to 8 pm, from Lane 5, Koregaon Park."],
  ],
  "Allergies": [
    ["Can you make nut-free cakes?", "Tell us when you order. Our kitchen uses nuts, wheat, dairy and eggs every day, so we can't guarantee there are no traces."],
  ],
};
