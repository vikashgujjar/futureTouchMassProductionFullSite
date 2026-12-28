import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Coastal Catch: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("restaurant-08");
export const to = sitePaths("restaurant-08");

export const info: SiteInfo = {
  business: "Coastal Catch",
  legalName: "Coastal Catch",
  industry: "restaurants",
  address: "Candolim Beach Road, near Fort Aguada, Goa 403515",
  city: "Goa",
  phone: "+91 832 248 9900",
  email: "ahoy@coastalcatch.in",
  hours: [["Open daily", "12 pm – 11 pm"], ["Golden hour", "6 – 7 pm on the deck"], ["Live music", "Fri & Sat from 6 pm"]],
  updated: "1 December 2026",
  deposit: "Tables need no advance. A private deck booking takes an advance of 25% of the set-menu total, adjusted against the bill.",
};

export const links = [
  { label: "Catch & deck", href: to.services, key: "services" },
  { label: "Our boats", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Book a table", href: to.contact, key: "contact" },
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
    slug: "daily-catch",
    name: "The daily catch",
    tag: "Off the boats by 6 am",
    photo: p.gallery[0],
    line: "Pomfret, prawns, lobster, oysters, kingfish and crab, priced by weight for two.",
    lead: "Whatever came off the boats that morning goes on ice and onto the board by 6:40 am: pomfret and kingfish from Malvan, tiger prawns from Ratnagiri, lobster from Vengurla, rock oysters from Karwar and mud crab from Alibaug. Prices are by weight for two, and when it's gone, it's gone; we never freeze.",
    facts: [["Board updated", "6:40 am"], ["Priced", "By weight, for two"], ["Frozen", "Never"], ["From", "₹180 an oyster"]],
    faq: [
      ["How do I choose a cooking style?", "Pick the fish, then tawa fry, recheado, Goan curry or butter garlic; we'll suggest what suits it."],
      ["Can I see the fish first?", "Yes, ask and we'll bring it from the ice to your table."],
    ],
  },
  {
    slug: "signature-plates",
    name: "Signature plates",
    tag: "What we're known for",
    photo: p.tall,
    line: "Oysters on ice, tiger prawns, whole grilled snapper, and fish with brown butter.",
    lead: "The plates our regulars come back for: Karwar rock oysters with a kokum mignonette, tiger prawns butter-garlic or crisp koliwada, a whole snapper grilled with recheado, lime and sea salt, and line-caught fish pan-seared in brown butter.",
    facts: [["Oysters", "Kokum mignonette"], ["Prawns", "Butter-garlic or koliwada"], ["Snapper", "Recheado, whole"], ["Fish & lemon", "Brown butter"]],
    faq: [
      ["Is there anything for non-seafood eaters?", "A short list of vegetarian Goan plates and a chicken xacuti."],
      ["How spicy is recheado?", "Medium-hot and tangy; we can make it milder."],
    ],
  },
  {
    slug: "sunset-deck",
    name: "Sunset on the deck",
    tag: "Forty seats · faces west",
    photo: p.about,
    line: "Forty seats on a teak deck, twenty steps from the waterline.",
    lead: "Forty seats on a teak deck twenty steps from the waterline, facing west for the sunset. Golden hour runs from 6 to 7 pm, and there's a live acoustic set every Friday and Saturday from 6 pm. Book this one early.",
    facts: [["Seats", "40"], ["To the water", "Twenty steps"], ["Golden hour", "6 – 7 pm"], ["Live music", "Fri & Sat from 6 pm"]],
    faq: [
      ["Are children welcome?", "Yes, till 9 pm."],
      ["What if it rains?", "In the monsoon, the deck has a canopy, and we'll move you indoors if the weather turns."],
    ],
  },
  {
    slug: "private-deck",
    name: "The private deck",
    tag: "Up to 30 guests",
    photo: p.gallery[3],
    line: "A deck of your own for up to thirty, with a seafood set menu.",
    lead: "Take a deck of your own for up to thirty guests: birthdays, rehearsal dinners or a team offsite. We set a seafood set menu from the morning's catch, and the bar runs a feni and kokum list just for you.",
    facts: [["Guests", "Up to 30"], ["Set menus", "From ₹2,800 per guest"], ["Advance", "25%"], ["Timing", "Lunch or sunset"]],
    faq: [
      ["Can we bring a cake or decorations?", "Yes, tell us when you book."],
      ["How far ahead should we book?", "Two to three weeks; earlier in December."],
    ],
  },
  {
    slug: "feni-bar",
    name: "The feni bar",
    tag: "Sours · spritzes",
    photo: p.cta,
    line: "Feni sours, kokum spritzes and cold beer, at the bar or on the deck.",
    lead: "Feni sours made with Goan cashew feni, kokum spritzes, cold beer and a short wine list, at the bar or carried out to the deck for golden hour. There's always a fresh juice and a non-alcoholic kokum cooler.",
    facts: [["Signature", "Feni sour"], ["Spritz", "Kokum"], ["Non-alcoholic", "Kokum cooler"], ["Served", "Bar or deck"]],
    faq: [
      ["Do I need to be 21?", "Yes, ID may be checked for alcohol."],
      ["Can I just come for drinks?", "Yes, at the bar; deck tables at sunset are kept for diners."],
    ],
  },
];

/* The catch board: fish, harbour, way, price, status. */
export const catchBoard: [string, string, string, string, string][] = [
  ["Pomfret (silver)", "Malvan", "Tawa fry or Goan curry", "₹1,350", "Plenty"],
  ["Tiger prawns", "Ratnagiri", "Butter garlic or koliwada", "₹1,180", "Plenty"],
  ["Lobster", "Vengurla", "Grilled, lime-chilli butter", "₹3,200", "Limited"],
  ["Rock oysters", "Karwar", "Raw, kokum mignonette", "₹180 ea", "Plenty"],
  ["Kingfish (surmai)", "Malvan", "Rava fry, recheado", "₹980", "Plenty"],
  ["Mud crab", "Alibaug", "Pepper masala", "₹2,400", "Limited"],
];

/* Cooking styles for the picker: id, name, description, heat (0–3). */
export const styles: [string, string, string, number][] = [
  ["tawa", "Tawa fry", "Rubbed with turmeric, chilli and rava, crisped on a hot iron tawa.", 1],
  ["recheado", "Recheado", "Stuffed with a red Goan paste of chilli, vinegar and garlic, then pan-fried.", 3],
  ["curry", "Goan curry", "Simmered in coconut, kokum and red chilli; served with rice.", 2],
  ["butter", "Butter garlic", "Tossed in butter, garlic and green chilli; mop it up with pão.", 0],
];

/* Boat to plate. */
export const tide: [string, string, string][] = [
  ["4:30 am", "Boats out", "Outriggers leave at first light, at low tide."],
  ["6:00 am", "Off the boats", "We buy at the jetty, fish by fish."],
  ["6:40 am", "On the board", "Onto crushed ice; prices chalked."],
  ["12:00 pm", "On your plate", "Cooked to order, the way you choose."],
];

export const faq: Record<string, [string, string][]> = {
  "Tables": [
    ["Do I need to book?", "For the deck at sunset, yes; book early. Indoor tables are often free for walk-ins."],
    ["When are you open?", "Every day, 12 pm to 11 pm."],
    ["Are children welcome?", "Yes, till 9 pm."],
  ],
  "The catch": [
    ["Is the fish fresh?", "It comes off the boats by 6 am and we never freeze. When a fish sells out, it comes off the board."],
    ["How are prices set?", "By weight, for two, and chalked on the board each morning."],
    ["Do you serve trawler fish?", "No, we buy from small boats at the jetty."],
  ],
  "Allergies": [
    ["Can you cater for shellfish allergies?", "Tell us when booking and when ordering. Our kitchen handles fish, shellfish, dairy, gluten and nuts, so we can't rule out traces."],
  ],
};
