import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Masala Darbar: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("restaurant-02");
export const to = sitePaths("restaurant-02");

export const info: SiteInfo = {
  business: "Masala Darbar",
  legalName: "Masala Darbar",
  industry: "restaurants",
  address: "N-14 Connaught Place, New Delhi 110001",
  city: "New Delhi",
  phone: "+91 11 2341 5566",
  email: "darbar@masaladarbar.in",
  hours: [["Lunch", "12 – 3:30 pm"], ["Dinner", "7 – 11:30 pm"], ["Sunday thali", "12 – 4 pm"]],
  updated: "1 December 2026",
  deposit: "Tables need no advance. The Durbar room, weddings and corporate orders take a 30% advance, adjusted against the final bill.",
};

export const links = [
  { label: "The menu & feasts", href: to.services, key: "services" },
  { label: "Our khansamas", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Reserve", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  urdu: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "the-darbar-menu",
    name: "The Darbar menu",
    urdu: "Lunch & dinner",
    photo: p.gallery[0],
    line: "Kebabs, dum biryanis and gravies simmered through the night.",
    lead: "Dum-cooked biryanis, kebabs that melt on the tongue and gravies simmered through the night, cooked by three generations of khansamas. The tandoor is fired with charcoal from 4 pm; the dal sits on coal overnight.",
    facts: [["Lunch", "12 – 3:30 pm"], ["Dinner", "7 – 11:30 pm"], ["Tandoor", "Charcoal, from 4 pm"], ["Dal Darbar", "Simmered overnight"]],
    faq: [
      ["Is the food very spicy?", "Mughlai food is rich rather than hot. Tell your server and we'll adjust the chilli."],
      ["Do you have vegetarian dishes?", "Plenty: paneer tikka Darbari, dahi ke kebab, dal Darbar and a vegetable biryani."],
    ],
  },
  {
    slug: "nawabi-thali",
    name: "The Nawabi thali",
    urdu: "Sundays only",
    photo: p.gallery[3],
    line: "Fourteen bowls on a beaten-brass platter, refilled until you wave us away.",
    lead: "Every Sunday from noon to 4 pm: fourteen small bowls on a beaten-brass platter. Two kebabs, three curries, dal, raita, biryani, breads and two sweets, refilled until you wave the khansama away.",
    facts: [["Price", "₹1,850 per guest"], ["When", "Sundays, 12 – 4 pm"], ["Bowls", "Fourteen"], ["Refills", "Until you stop us"]],
    faq: [
      ["Is there a vegetarian thali?", "Yes, at the same price, with paneer and vegetable dishes in place of the meat."],
      ["Do children pay full price?", "Children under 10 pay ₹950."],
    ],
  },
  {
    slug: "durbar-room",
    name: "The Durbar room",
    urdu: "Private dining",
    photo: p.about,
    line: "Twenty-four seats under hand-painted ceilings, with a set royal feast.",
    lead: "Our private room seats 24 under hand-painted ceilings. We'll plan a set royal feast with you, from a kebab platter to the shahi tukda, and a khansama will carve and serve at the table.",
    facts: [["Guests", "Up to 24"], ["Feast", "From ₹3,200 per guest"], ["Advance", "30%"], ["Carving", "At the table"]],
    faq: [
      ["Can we bring our own decorations?", "Yes, flowers and small decorations are welcome; no confetti, please."],
      ["Is there a minimum spend?", "A minimum of 12 guests on Friday and Saturday evenings."],
    ],
  },
  {
    slug: "weddings-and-sangeets",
    name: "Weddings & sangeets",
    urdu: "Catering",
    photo: p.gallery[4],
    line: "Full-service catering for 50 to 800, with live tandoor counters.",
    lead: "We bring the Darbar to your venue: full-service catering for 50 to 800 guests, with live tandoor and kebab counters, a dum biryani handi opened in front of your guests and our own serving staff.",
    facts: [["Guests", "50 – 800"], ["Live counters", "Tandoor & kebab"], ["Tasting", "Free for the couple"], ["Advance", "30% to book the date"]],
    faq: [
      ["Do you travel outside Delhi?", "Across Delhi NCR as standard; further afield on request."],
      ["Can we do a tasting?", "Yes, a free tasting for the couple and two family members, once the date is booked."],
    ],
  },
  {
    slug: "corporate-thali-boxes",
    name: "Corporate thali boxes",
    urdu: "Office lunches",
    photo: p.gallery[1],
    line: "Thali boxes delivered warm across the city, 20 boxes minimum.",
    lead: "Lunch for the office, delivered warm in insulated boxes across Delhi: a kebab, two curries, dal, rice, breads and a sweet, with vegetarian and non-vegetarian boxes in any mix. Minimum 20 boxes, ordered by 6 pm the day before.",
    facts: [["Minimum", "20 boxes"], ["Order by", "6 pm, day before"], ["From", "₹450 per box"], ["Delivery", "Across Delhi"]],
    faq: [
      ["Can we mix veg and non-veg?", "Yes, in any proportion, labelled on each box."],
      ["Is delivery free?", "Free within 10 km of Connaught Place; a small charge beyond."],
    ],
  },
];

export const menu: [string, [string, string, string][]][] = [
  ["Kebabs", [["Galouti kebab", "Lucknowi minced lamb, ulte tawe ka paratha", "₹695"], ["Paneer tikka Darbari", "saffron marinade, smoked in clay", "₹545"], ["Dahi ke kebab", "hung curd, rose petal, mint", "₹495"]]],
  ["Shahi mains", [["Nalli nihari", "slow-braised shank, eight-hour gravy", "₹1,195"], ["Murgh makhani", "our family recipe since 1987", "₹845"], ["Dal Darbar", "black lentils simmered overnight on coal", "₹595"]]],
  ["Meetha", [["Shahi tukda", "saffron rabdi, silver leaf", "₹445"], ["Gulab-e-gulkand kulfi", "rose, betel, pistachio", "₹395"]]],
];

export const spices: [string, string, string, string][] = [
  ["chilli", "Kashmiri chilli", "Colour and gentle warmth in our rogan josh.", "#b3261a"],
  ["cardamom", "Green cardamom", "Hand-cracked for the biryani and kulfi.", "#7f9a48"],
  ["saffron", "Saffron", "From Pampore, steeped overnight in warm milk.", "#e98a1c"],
  ["stoneflower", "Black stone flower", "The secret earthiness in our Chettinad masala.", "#4a4440"],
  ["turmeric", "Turmeric", "Ground fresh every morning, for the dal and the marinades.", "#e0b23a"],
  ["cinnamon", "Cinnamon bark", "Whole in the biryani, ground in the garam masala.", "#8a5a33"],
  ["mace", "Mace", "The warm, floral note in the galouti.", "#d9c7a0"],
];

export const people: [string, string, PhotoData][] = [
  ["Ustad Rafiq Qureshi", "Head khansama, dum & kebabs", p.s.chef],
  ["Faisal Qureshi", "Third generation, runs the floor", p.team[0]],
];

export const faq: Record<string, [string, string][]> = {
  "Reservations": [
    ["Do I need to reserve?", "For dinner on weekends and for the Sunday thali, yes. Weekday lunch is usually fine as a walk-in."],
    ["How long do you hold a table?", "15 minutes past your reservation; call us if you're running late."],
  ],
  "Food": [
    ["Can you cook for allergies?", "Tell us when you book and again when you order. Many dishes contain nuts and dairy, and our kitchen handles both throughout."],
    ["Is your meat halal?", "Yes, all our meat is halal."],
    ["Is the silver leaf real?", "Yes, edible silver leaf, on the shahi tukda only. Ask us to leave it off if you prefer."],
  ],
  "Feasts & catering": [
    ["How much advance do you need for events?", "30% to confirm the Durbar room, a wedding date or a corporate order, adjusted against the final bill."],
    ["What's the minimum for catering?", "50 guests for weddings and sangeets; 20 boxes for corporate lunches."],
  ],
};
