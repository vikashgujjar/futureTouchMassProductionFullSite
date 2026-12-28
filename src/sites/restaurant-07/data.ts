import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* The Saffron Table: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("restaurant-07");
export const to = sitePaths("restaurant-07");

export const info: SiteInfo = {
  business: "The Saffron Table",
  legalName: "The Saffron Table",
  industry: "restaurants",
  address: "Khotachiwadi, Girgaon, Mumbai 400004",
  city: "Mumbai",
  phone: "+91 22 2385 7140",
  email: "table@saffrontable.in",
  hours: [["Wednesday – Sunday", "One sitting, 8 pm sharp"], ["Duration", "About 2 hours 30 minutes"], ["Bookings", "Open on the 1st for the following month"]],
  updated: "1 December 2026",
  deposit: "Seats are paid in full when your booking is confirmed. Tickets are refundable up to 72 hours before your date, or transferable to a friend at any time.",
};

export const links = [
  { label: "The menu", href: to.services, key: "services" },
  { label: "The kitchen", href: to.about, key: "about" },
  { label: "Before you dine", href: to.faq, key: "faq" },
  { label: "Request a seat", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  platform: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "tasting-menu",
    name: "The winter menu",
    platform: "Platform 1",
    photo: p.s.mains,
    line: "Six courses, one region each, twenty guests, one sitting at 8 pm.",
    lead: "Six courses, each one a region of India seen from a train window: Kashmiri saffron, the coast, a garden, clay, the monsoon and a last sweet stop. Twenty guests share one sitting that begins at 8 pm sharp.",
    facts: [["Price", "₹7,500 per guest"], ["Courses", "Six"], ["Guests", "Twenty, one sitting"], ["Starts", "8 pm sharp"]],
    faq: [
      ["How long is dinner?", "About two and a half hours."],
      ["Does the menu change?", "With the seasons; this is the winter menu."],
    ],
  },
  {
    slug: "vegetarian-menu",
    name: "The vegetarian menu",
    platform: "Platform 2",
    photo: p.gallery[1],
    line: "The same six regions, cooked without meat or fish, with 48 hours' notice.",
    lead: "The same six regions and the same evening, cooked without meat or fish. Tell us at least 48 hours before your date and the kitchen will plan your courses alongside the main menu.",
    facts: [["Price", "₹7,500 per guest"], ["Notice", "48 hours"], ["Courses", "Six"], ["Also adapted", "Pescatarian, gluten-free, nut allergies"]],
    faq: [
      ["Is it vegan?", "We can make it vegan with the same notice; tell us when booking."],
      ["Can one guest be vegetarian and another not?", "Yes, at the same table."],
    ],
  },
  {
    slug: "wine-pairing",
    name: "Wine pairing",
    platform: "Platform 3",
    photo: p.gallery[4],
    line: "Six pours from small Indian and Old World producers, ₹4,200.",
    lead: "Six pours, one for each course, from small Indian and Old World producers, chosen by our sommelier Rhea Fernandes and poured with a story about where each comes from.",
    facts: [["Price", "₹4,200"], ["Pours", "Six"], ["Producers", "Small, Indian & Old World"], ["Chosen by", "Rhea Fernandes"]],
    faq: [
      ["Can I decide on the night?", "Yes; choose 'decide on the night' when you book."],
      ["Do you serve wine by the glass?", "Yes, a short list alongside the pairing."],
    ],
  },
  {
    slug: "temperance-pairing",
    name: "Temperance pairing",
    platform: "Platform 4",
    photo: p.cta,
    line: "House ferments, cold-pressed juices and tea infusions, ₹2,400.",
    lead: "As considered as the wine: house ferments, cold-pressed juices and tea infusions, one for each course, made in our kitchen.",
    facts: [["Price", "₹2,400"], ["Drinks", "Six"], ["Made", "In our kitchen"], ["Alcohol", "None"]],
    faq: [
      ["Is it sweet?", "No; most drinks are tart, savoury or bitter, to match the food."],
      ["Can children have it?", "Guests are 12 and over; yes, they can."],
    ],
  },
  {
    slug: "gift-a-seat",
    name: "Gift a seat",
    platform: "Platform 5",
    photo: p.about,
    line: "A seat at the table as a gift, valid for twelve months.",
    lead: "Give someone an evening: a voucher for a seat at the table, with or without a pairing, valid for twelve months. They book with it on the 1st of any month like everyone else.",
    facts: [["One seat", "₹7,500"], ["With wine pairing", "₹11,700"], ["With temperance pairing", "₹9,900"], ["Valid", "12 months"]],
    faq: [
      ["How is the voucher sent?", "By email, as a card you can print or forward."],
      ["Can it be refunded?", "Vouchers aren't refundable, but they can be passed on to anyone."],
    ],
  },
];

/* The six courses as stations: numeral, chapter, dish, region, arrival time, colour. */
export const courses: [string, string, string, string, string, string][] = [
  ["I", "Kashmiri saffron", "Saffron consommé, morel, toasted walnut", "Pampore, Kashmir", "8:00", "#e5992a"],
  ["II", "Coastal", "Kokum-cured kingfish, coconut, curry leaf ash", "Konkan coast", "8:25", "#5f8a86"],
  ["III", "Garden", "Heirloom carrot, smoked yoghurt, nigella", "Kodaikanal hills", "8:50", "#d97b2e"],
  ["IV", "Clay", "Duck, black lime, jamun glaze, kohlrabi", "Wayanad, Kerala", "9:15", "#6b2a22"],
  ["V", "Monsoon", "Rice kheer, jaggery foam, sea salt", "Marakkanam", "9:50", "#c98a3d"],
  ["VI", "Mignardise", "Saffron pâte de fruit, cardamom truffle", "Back to Pampore", "10:15", "#b0852c"],
];

export const producers: [string, string, string][] = [
  ["Saffron", "Pampore, Kashmir", "Picked by hand in a three-week autumn window."],
  ["Heirloom rice", "Wayanad, Kerala", "Gandhakasala, grown by a farming co-operative."],
  ["Goat cheese", "Kodaikanal hills", "From a two-person dairy, aged for six weeks."],
  ["Sea salt", "Marakkanam", "Raked from pans on the Coromandel coast."],
];

export const faq: Record<string, [string, string][]> = {
  "Booking": [
    ["When do bookings open?", "On the 1st of each month, for the following month. We seat twenty guests, Wednesday to Sunday."],
    ["How do I pay?", "We email a payment link when we confirm your seat."],
    ["Can I cancel?", "Tickets are refundable up to 72 hours before your date, or transferable to a friend at any time."],
  ],
  "On the night": [
    ["What should I wear?", "Smart casual."],
    ["What time should I arrive?", "By 7:50 pm. The single sitting begins at 8 pm sharp and runs about two and a half hours."],
    ["Can I bring children?", "Guests aged 12 and over."],
  ],
  "Food": [
    ["Do you cater for dietary needs?", "We adapt for vegetarian, pescatarian, gluten-free and nut allergies. The vegetarian menu needs 48 hours' notice; tell us about allergies when booking."],
    ["Is there a non-alcoholic pairing?", "Yes, the temperance pairing, ₹2,400."],
  ],
};
