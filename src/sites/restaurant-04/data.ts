import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Kōji Ramen Bar: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("restaurant-04");
export const to = sitePaths("restaurant-04");

export const info: SiteInfo = {
  business: "Kōji Ramen Bar",
  legalName: "Kōji Ramen Bar",
  industry: "restaurants",
  address: "Kamala Mills, Lower Parel, Mumbai 400013",
  city: "Mumbai",
  phone: "+91 22 4971 2233",
  email: "slurp@kojiramen.in",
  hours: [["Sun – Wed", "7 pm – midnight"], ["Thu – Sat", "7 pm – 2 am"], ["Stools held", "10 minutes past your slot"]],
  updated: "1 December 2026",
  deposit: "Stool bookings need no advance. A full-counter booking takes an advance of ₹12,000, adjusted against the bill.",
};

export const links = [
  { label: "Bowls & counter", href: to.services, key: "services" },
  { label: "The broth", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Book a stool", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  jp: string;
  no: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "four-bowls",
    name: "The four bowls",
    jp: "ラーメン",
    no: "01",
    photo: p.tall,
    line: "Tonkotsu, shoyu, spicy miso and yasai shio, noodles pulled to order.",
    lead: "Four broths, noodles pulled to order: an 18-hour tonkotsu with black garlic oil, a chicken and dashi shoyu, a spicy red miso with butter and corn, and a kombu and shiitake shio for vegetarians.",
    facts: [["Bowls", "Four"], ["Tonkotsu", "18-hour broth"], ["From", "₹540"], ["Kaedama", "+₹110 refill"]],
    faq: [
      ["Is there a vegetarian ramen?", "Yes, the yasai shio: kombu and shiitake broth, charred greens and tofu."],
      ["Can I make it less spicy?", "The spicy miso comes in three heats; ask for ichi (mild)."],
    ],
  },
  {
    slug: "counter-stools",
    name: "Counter stools",
    jp: "カウンター",
    no: "02",
    photo: p.s.chef,
    line: "Twelve stools around the open kitchen, held 10 minutes past your slot.",
    lead: "Twelve stools, one counter, the chefs right in front of you. Pick a time and up to four stools, and we'll hold them for ten minutes past your slot. Walk-ins get any stool that's free.",
    facts: [["Stools", "Twelve"], ["Per booking", "Up to 4"], ["Held", "10 minutes"], ["Walk-ins", "Welcome"]],
    faq: [
      ["Can I book for six?", "Up to four per booking at the counter; call us and we'll seat a group of six together if we can."],
      ["How long is a sitting?", "Most guests stay 40 minutes. Ramen is best eaten fast."],
    ],
  },
  {
    slug: "late-night",
    name: "Late night, Thu – Sat",
    jp: "深夜",
    no: "03",
    photo: p.cta,
    line: "The kitchen stays on till 2 a.m. with highballs and a vinyl set.",
    lead: "Thursday to Saturday, the kitchen stays on till 2 a.m. for late-night bowls, highballs and a vinyl set at the counter. The last bowl goes out at 1:30.",
    facts: [["Days", "Thu – Sat"], ["Kitchen", "Till 2 am"], ["Last bowl", "1:30 am"], ["Music", "Vinyl at the counter"]],
    faq: [
      ["Do I need to book late?", "After 11 pm it's walk-in only."],
      ["Is there a late menu?", "All four bowls, gyoza and highballs."],
    ],
  },
  {
    slug: "gyoza-and-sides",
    name: "Gyoza & toppings",
    jp: "餃子",
    no: "04",
    photo: p.s.mains,
    line: "Pan-fried gyoza, ajitama, chashu, menma and a kaedama refill.",
    lead: "Pan-fried pork or vegetable gyoza, and toppings to build your bowl: a soft ajitama egg, two slices of chashu, menma bamboo, black garlic oil, nori, and a kaedama refill of noodles for the broth you haven't finished.",
    facts: [["Gyoza (6)", "₹340"], ["Chashu (2)", "₹180"], ["Extra noodles", "₹110"], ["Ajitama", "₹90"]],
    faq: [
      ["Are the gyoza vegetarian?", "We make a pork and a cabbage-shiitake version."],
      ["What's kaedama?", "A refill of noodles for the broth you have left. Order it before the broth cools."],
    ],
  },
  {
    slug: "full-counter",
    name: "Book the whole counter",
    jp: "貸切",
    no: "05",
    photo: p.about,
    line: "All twelve stools, a set of bowls and gyoza, for birthdays and teams.",
    lead: "Take all twelve stools for a birthday, a team night or a ramen club, Sunday to Wednesday. Every guest gets a bowl of their choice, gyoza for the counter and a highball or soft drink, with the chefs cooking just for you.",
    facts: [["Guests", "Up to 12"], ["Days", "Sun – Wed"], ["Price", "₹1,500 per guest"], ["Advance", "₹12,000"]],
    faq: [
      ["Can we choose our own music?", "Yes, bring a playlist or a stack of records."],
      ["How long do we get the counter?", "Two hours."],
    ],
  },
];

export const bowls: [string, string, string, string, string, string][] = [
  ["tonkotsu", "豚骨", "Tonkotsu Kuro", "18-hour pork bone broth, black garlic oil, chashu, ajitama", "₹690", "#f3e6cc"],
  ["shoyu", "醤油", "Shoyu Classic", "Chicken & dashi, aged soy tare, menma, nori", "₹590", "#a8662a"],
  ["miso", "辛味噌", "Spicy Miso", "Red miso, chilli oil, minced pork, corn, butter", "₹640", "#c2481e"],
  ["shio", "野菜", "Yasai Shio", "Kombu & shiitake broth, charred greens, tofu", "₹540", "#e6cf8a"],
];

export const broth: [string, string][] = [
  ["0 h", "Pork trotters and bones blanched and scrubbed."],
  ["2 h", "A rolling boil begins, never a simmer."],
  ["12 h", "Collagen emulsifies; the broth turns milk-white."],
  ["18 h", "Strained, seasoned with tare, served."],
];

export const rules: [string, string, string][] = [
  ["啜る", "Slurp", "It cools the noodles and opens up the broth. Loud is polite here."],
  ["早く", "Eat fast", "Ramen is best in the first five minutes before the noodles soften."],
  ["替玉", "Kaedama", "Finished your noodles but not the broth? Order a refill for ₹110."],
  ["完飲", "Drink the broth", "Eighteen hours went into it. Leaving it is a small heartbreak."],
];

export const faq: Record<string, [string, string][]> = {
  "Stools & booking": [
    ["Do I need to book?", "No, walk-ins are welcome. Booking holds your stools for ten minutes past your slot."],
    ["What time do you close?", "Midnight Sunday to Wednesday, 2 a.m. Thursday to Saturday."],
  ],
  "Bowls": [
    ["Can you cook for allergies?", "Tell us when you book and at the counter. Our broths use pork, chicken, fish, soy, wheat and sesame, and our kitchen is small, so traces are possible in every bowl."],
    ["Are the noodles gluten-free?", "No, our noodles are wheat. The shio broth can be served with rice instead."],
    ["Is there a vegetarian broth?", "Yes, the yasai shio, made from kombu and shiitake."],
  ],
  "At the counter": [
    ["Is slurping rude?", "Not here. Loud is polite."],
    ["Is there a service charge?", "No. Tips are shared with the kitchen."],
  ],
};

export const toppings: [string, string][] = [
  ["Ajitama egg", "₹90"],
  ["Chashu (2 slices)", "₹180"],
  ["Menma bamboo", "₹70"],
  ["Extra noodles (kaedama)", "₹110"],
  ["Black garlic oil", "₹60"],
  ["Nori sheets", "₹50"],
  ["Gyoza (6)", "₹340"],
];
