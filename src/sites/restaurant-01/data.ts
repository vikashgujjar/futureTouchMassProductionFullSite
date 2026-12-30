import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Ember & Oak: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("restaurant-01");
export const to = sitePaths("restaurant-01");

export const info: SiteInfo = {
  business: "Ember & Oak",
  legalName: "Ember & Oak Hospitality",
  industry: "restaurants",
  address: "22 Chapel Road, Bandra West, Mumbai 400050",
  city: "Mumbai",
  phone: "+91 22 2640 1122",
  email: "table@emberandoak.in",
  hours: [["Tue – Sun", "7 pm – 12:30 am"], ["Last order", "11:30 pm"], ["Monday", "Closed"]],
  updated: "1 December 2026",
  deposit: "Tables for up to 6 need no advance. Groups of 7 or more, large-format dishes and private dining take an advance of ₹2,000 per guest, adjusted against the bill.",
};

export const links = [
  { label: "Menu & dining", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  ticket: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "dinner",
    name: "Dinner by the fire",
    ticket: "T-04",
    photo: p.hero,
    line: "Tonight's menu: from the embers, over the oak, to finish.",
    lead: "A short menu in three acts, all of it cooked on wood and charcoal: small plates from the embers, big cuts and whole fish over the oak, and desserts that meet the fire last. It changes with the market, so treat it as tonight's, not forever's.",
    facts: [["Seats", "48"], ["Kitchen", "Wood & charcoal only"], ["Dinner", "7 pm – 12:30 am"], ["Last order", "11:30 pm"]],
    faq: [
      ["Is there a vegetarian menu?", "About half the small plates are vegetarian, and the kitchen will build a vegetarian main for you on request."],
      ["How much should I order?", "Two small plates and one main per person is comfortable; the large-format dishes feed two to three."],
    ],
  },
  {
    slug: "hearth-counter",
    name: "The hearth counter",
    ticket: "C-02",
    photo: p.s.chef,
    line: "Eight stools facing the fire, released at 4 pm every day.",
    lead: "Eight stools face the hearth, close enough to feel the heat and watch every plate leave the pass. They aren't bookable in advance: we release them at 4 pm each day, first come, first served, by phone or this website.",
    facts: [["Stools", "Eight"], ["Released", "4 pm daily"], ["Party size", "Up to 2"], ["View", "The whole hearth"]],
    faq: [
      ["Can I book the counter a week ahead?", "No. Counter stools are released at 4 pm on the day."],
      ["Is it hot at the counter?", "Warm, yes. We keep cold water and a fan on hand."],
    ],
  },
  {
    slug: "large-format",
    name: "Large-format, for the table",
    ticket: "T-11",
    photo: p.gallery[1],
    line: "The 14-hour lamb shoulder and the whole seabass, to share.",
    lead: "Our lamb shoulder spends 14 hours over smouldering oak, and the whole seabass is grilled over mango wood and dressed with salsa verde. Both are made for sharing and limited each night, so order them when you book.",
    facts: [["Lamb shoulder", "₹1,890"], ["Whole seabass", "₹1,680"], ["Ribeye 350 g", "₹2,450"], ["Order", "When you book"]],
    faq: [
      ["Why order ahead?", "The lamb starts the day before. We make a limited number, and they sell out most nights."],
      ["How many does it feed?", "Two to three, with sides."],
    ],
  },
  {
    slug: "the-bar",
    name: "The smoke bar",
    ticket: "B-07",
    photo: p.s.drinks,
    line: "Smoked old fashioneds, fire-charred citrus and cold beer.",
    lead: "Six seats at the bar, where the bartenders smoke glasses over oak chips, char citrus on the hearth and make our smoked old fashioned. Walk-ins only, with a short menu of plates from the embers.",
    facts: [["Seats", "Six"], ["Signature", "Smoked old fashioned"], ["Booking", "Walk-ins only"], ["Food", "Ember plates"]],
    faq: [
      ["Do you serve non-alcoholic drinks?", "Yes, smoked lemonade, kokum and tonic, and charred pineapple soda."],
      ["Can I just come for a drink?", "Of course; the bar is walk-in only."],
    ],
  },
  {
    slug: "private-dining",
    name: "Private dining",
    ticket: "P-48",
    photo: p.s.interior,
    line: "Take the whole room, the fire and a set menu, for up to 48.",
    lead: "Book the whole restaurant for a birthday, a team dinner or a celebration: all 48 seats, the hearth to yourselves and a set menu we plan with you. Monday is our day off, but we'll open for private dinners of 30 or more.",
    facts: [["Guests", "20 – 48"], ["Set menu", "From ₹3,500 per guest"], ["Advance", "₹2,000 per guest"], ["Mondays", "Open for 30+"]],
    faq: [
      ["Can we bring our own cake?", "Yes, with no cutting charge."],
      ["How far ahead should we book?", "Three to four weeks for Fridays and Saturdays."],
    ],
  },
];

export const menu: [string, [string, string, string][]][] = [
  ["From the embers", [["Coal-roasted beetroot", "whipped feta, burnt honey", "₹540"], ["Oak-smoked burrata", "charred peach, basil oil", "₹690"], ["Ember-baked sourdough", "cultured butter", "₹260"]]],
  ["Over the oak", [["Dry-aged ribeye 350 g", "bone-marrow jus", "₹2,450"], ["Whole grilled seabass", "salsa verde", "₹1,680"], ["Smoked lamb shoulder", "pomegranate, flatbread", "₹1,890"]]],
  ["To finish", [["Fire-toasted marshmallow tart", "", "₹480"], ["Smoked chocolate", "sea salt, crème fraîche", "₹520"]]],
];

export const woods: [string, string, string][] = [
  ["Oak", "Long, steady heat for the 14-hour lamb shoulder.", "Steady"],
  ["Mango wood", "Sweet, mellow smoke that suits fish and vegetables.", "Mellow"],
  ["Coconut husk", "Fierce, fast flame for flatbreads and charred greens.", "Fierce"],
];

export const words: [string, string][] = [
  ["Sit at the counter and watch the fire. It's dinner and theatre.", "Dev, counter 2"],
  ["Proper wood-fire cooking, no shortcuts. The bread alone is worth the trip.", "Ankur, table 11"],
];

export const people: [string, string, PhotoData][] = [
  ["Aditya Rane", "Chef & fire keeper", p.tall],
  ["Rohan D'Souza", "General manager", p.team[2]],
];

export const faq: Record<string, [string, string][]> = {
  "Booking": [
    ["Do I need to book?", "For tables, yes, especially Thursday to Saturday. Counter stools are released at 4 pm daily, and the bar is walk-in."],
    ["How long do you hold a table?", "15 minutes past your booking time; call us if you're running late."],
    ["Do groups need an advance?", "Groups of 7 or more take an advance of ₹2,000 per guest, adjusted against the bill and refunded in full with 72 hours' notice."],
  ],
  "Food & allergies": [
    ["Can you cook for allergies?", "Tell us when you book and again when you order. Our kitchen handles nuts, gluten and dairy, so we can't promise a dish is free of traces."],
    ["Do you have vegetarian dishes?", "Yes, about half the small plates, and a vegetarian main on request."],
  ],
  "On the night": [
    ["Is there a dress code?", "No. Do expect to smell faintly of woodsmoke afterwards."],
    ["Is there a service charge?", "No service charge is added. Tipping is up to you and goes entirely to the team."],
  ],
};
