import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Smoke Street BBQ: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("restaurant-09");
export const to = sitePaths("restaurant-09");

export const info: SiteInfo = {
  business: "Smoke Street BBQ",
  legalName: "Smoke Street BBQ",
  industry: "restaurants",
  address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
  city: "Hyderabad",
  phone: "+91 40 4900 1234",
  email: "pit@smokestreet.in",
  hours: [["Mon – Wed", "Jubilee Hills · 6 – 11 pm"], ["Thu – Fri", "HITEC City · 12 – 3 pm, 7 – 11 pm"], ["Sat – Sun", "Gachibowli · 1 pm – midnight"]],
  updated: "1 December 2026",
  deposit: "Truck catering takes an advance of 30% to hold your date, adjusted against the final bill. Pre-orders are paid at pickup.",
};

export const links = [
  { label: "Combos & catering", href: to.services, key: "services" },
  { label: "The pit", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Order ahead", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  tag: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "combos",
    name: "Combo deals",
    tag: "Save about 20%",
    photo: p.gallery[3],
    line: "The Pitmaster, Burger Bros and Rib Riot, all day, every day.",
    lead: "Three combos, all day, every day, about 20% cheaper than ordering the same things à la carte: The Pitmaster (half rack of pork ribs, brisket, two sides and a soda), Burger Bros (two smash burgers, loaded fries and two cold drinks) and Rib Riot (a full rack of ribs with slaw, pickles and cornbread, for three).",
    facts: [["The Pitmaster", "₹899 (was ₹1,140)"], ["Burger Bros", "₹649 (was ₹820)"], ["Rib Riot", "₹1,099 (was ₹1,350)"], ["Available", "All day, every day"]],
    faq: [
      ["Can I swap a side?", "Yes: slaw, mac & cheese, pickles, cornbread or fries."],
      ["Is there a vegetarian combo?", "Ask for the smoked jackfruit burger in Burger Bros."],
    ],
  },
  {
    slug: "the-truck",
    name: "Find the truck",
    tag: "Three stops a week",
    photo: p.hero,
    line: "Jubilee Hills, HITEC City and Gachibowli, on a fixed weekly route.",
    lead: "The red truck runs the same route every week: Jubilee Hills Road No. 36 from Monday to Wednesday, the Cyber Towers lane in HITEC City on Thursday and Friday, and Gachibowli Stadium gate 2 at the weekend.",
    facts: [["Mon – Wed", "Jubilee Hills · 6 – 11 pm"], ["Thu – Fri", "HITEC City · lunch & dinner"], ["Sat – Sun", "Gachibowli · 1 pm – midnight"], ["Pre-order", "By phone, pickup at the hatch"]],
    faq: [
      ["What if it rains?", "We stay open unless it's a storm; we'll post any change on the phone line's WhatsApp status."],
      ["Do you take cards?", "Cards and UPI at the hatch."],
    ],
  },
  {
    slug: "truck-catering",
    name: "Truck catering",
    tag: "40 – 400 guests",
    photo: p.gallery[5],
    line: "Bring Big Bertha to an office party, sangeet or society event.",
    lead: "We park the truck at your office party, wedding sangeet or society event and serve straight from the hatch, with Big Bertha's brisket, ribs, pulled pork and smash burgers, for 40 to 400 guests.",
    facts: [["Guests", "40 – 400"], ["Menu", "Built from our combos"], ["Advance", "30% to hold the date"], ["Setup", "Truck + serving crew"]],
    faq: [
      ["How far ahead should I book?", "Two weeks for most events; a month for weekends in wedding season."],
      ["Do you need power?", "No, the truck runs on its own generator; we need a flat space about 8 m long."],
    ],
  },
  {
    slug: "office-orders",
    name: "Bulk office orders",
    tag: "Delivered in trays",
    photo: p.gallery[0],
    line: "Combos and trays for the team, delivered to HITEC City and around.",
    lead: "Combos and sharing trays for team lunches and Friday treats, delivered in insulated trays to offices in HITEC City, Gachibowli and Jubilee Hills, with plates, napkins and wet wipes. One GST invoice.",
    facts: [["Minimum", "15 people"], ["Delivery", "HITEC City · Gachibowli · Jubilee Hills"], ["Notice", "Order by 6 pm the day before"], ["Billing", "One GST invoice"]],
    faq: [
      ["Can you label food for vegetarians?", "Yes, vegetarian trays are packed and labelled separately."],
      ["How long does it stay hot?", "About an hour in our insulated trays."],
    ],
  },
  {
    slug: "the-2kg-challenge",
    name: "The 2 kg challenge",
    tag: "Are you brave?",
    photo: p.gallery[2],
    line: "Brisket, ribs, pulled pork, wings and fries; finish in 30 minutes and it's free.",
    lead: "Brisket, ribs, pulled pork, wings and fries: two kilos on one tray. Finish it alone in 30 minutes and it's free, plus your photo on the wall of fame. If you don't, it's ₹2,499 and a very good dinner.",
    facts: [["Weight", "2 kg"], ["Time", "30 minutes"], ["If you finish", "Free + wall of fame"], ["If you don't", "₹2,499"]],
    faq: [
      ["Can I share it?", "Not for the challenge; as a sharing platter, of course."],
      ["Where can I take it?", "At the truck at the weekend in Gachibowli, where we have tables. Please eat at a pace that's safe for you."],
    ],
  },
];

/* The truck's weekly stops: id, days, place, hours. */
export const stops: [string, string, string, string][] = [
  ["mon", "Mon – Wed", "Jubilee Hills Road No. 36", "6 pm – 11 pm"],
  ["thu", "Thu – Fri", "HITEC City, Cyber Towers lane", "12 – 3 pm, 7 – 11 pm"],
  ["sat", "Sat – Sun", "Gachibowli Stadium, gate 2", "1 pm – midnight"],
];

export const sauces: [string, string, string][] = [
  ["Sweet heat", "Jaggery, tamarind and Kashmiri chilli", "#c2410c"],
  ["Smoke bomb", "Chipotle, cumin and burnt onion", "#5b2a1a"],
  ["Ghost town", "Bhut jolokia and charred lime", "#d7261e"],
  ["Mustard gold", "Kasundi and wildflower honey", "#e0a100"],
];

export const meats = ["Brisket", "Pulled pork", "Smash burgers", "Burnt ends", "Mac & cheese", "Pickles", "Hot links", "Cornbread"];

export const faq: Record<string, [string, string][]> = {
  "The truck": [
    ["Where is the truck today?", "Mon – Wed at Jubilee Hills Road No. 36, Thu – Fri in HITEC City by the Cyber Towers lane, Sat – Sun at Gachibowli Stadium gate 2."],
    ["Can I order ahead?", "Yes, call us or use the form and pick up at the hatch."],
  ],
  "The meat": [
    ["How long is it smoked?", "Brisket goes in for about 14 hours over hickory and tamarind wood, at a pit temperature of about 110 °C."],
    ["Do you have vegetarian food?", "A smoked jackfruit burger, mac & cheese, slaw, pickles, cornbread and fries."],
    ["Do you serve pork?", "Yes: ribs, pulled pork and hot links. Brisket, burgers and wings are pork-free; ask at the hatch."],
  ],
  "Catering & orders": [
    ["How many guests can you cater for?", "40 to 400."],
    ["How much is the advance?", "30% to hold your date, adjusted against the final bill."],
  ],
};
