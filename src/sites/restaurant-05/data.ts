import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Brew Theory Coffee: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("restaurant-05");
export const to = sitePaths("restaurant-05");

export const info: SiteInfo = {
  business: "Brew Theory Coffee",
  legalName: "Brew Theory Coffee Roasters",
  industry: "restaurants",
  address: "80 Feet Road, Koramangala 4th Block, Bengaluru 560034",
  city: "Bengaluru",
  phone: "+91 80 4129 6630",
  email: "hello@brewtheory.in",
  hours: [["Every day", "7 am – 9 pm"], ["Laptops", "Welcome till 5 pm"], ["Roasting", "Tuesdays"]],
  updated: "1 December 2026",
  deposit: "Workshops are paid in full when you book. Subscriptions are billed each month and can be paused or cancelled before the next roast date.",
};

export const links = [
  { label: "Coffee & workshops", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  tag: string;
  roast: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "brew-bar",
    name: "The brew bar",
    tag: "Pour-over · AeroPress · cold brew",
    roast: "#8a4a20",
    photo: p.tall,
    line: "Pick a bean, pick a method; every dose weighed and every pour timed.",
    lead: "Pick a bean and a method. Our baristas weigh every dose to a tenth of a gram and time every pour: V60 for a clean, tea-like cup, AeroPress for body, Chemex for two, and an 18-hour cold brew on tap.",
    facts: [["V60", "₹260 · 3:00"], ["AeroPress", "₹240 · 2:00"], ["Chemex for two", "₹420 · 4:30"], ["Cold brew", "₹280 · 18 h"]],
    faq: [
      ["Do you have milk drinks?", "Yes, espresso, cortado, flat white and latte, with oat milk on request."],
      ["Which method should I start with?", "Tell the barista what you usually drink; a V60 of the washed Bababudan coffee is a good first pour-over."],
    ],
  },
  {
    slug: "single-origins",
    name: "Single-origin beans",
    tag: "Roasted Tuesdays · 250 g",
    roast: "#6b3618",
    photo: p.gallery[2],
    line: "Three Indian origins this month, roasted on Tuesdays, from ₹650 a bag.",
    lead: "Three Indian single origins this month, roasted every Tuesday in 250 g bags with a one-way valve: a natural from Baba Budangiri, a washed coffee from the Bababudan Hills and a honey-processed lot from the Araku Valley.",
    facts: [["Bag", "250 g"], ["From", "₹650"], ["Roasted", "Tuesdays"], ["Grind", "Whole bean or for your method"]],
    faq: [
      ["How long do beans stay fresh?", "Best between one and five weeks after the roast date printed on the bag."],
      ["Can you grind for me?", "Yes, for any method; whole beans keep their aroma longer."],
    ],
  },
  {
    slug: "subscription",
    name: "Beans by post",
    tag: "Every fortnight · anywhere in India",
    roast: "#4a2817",
    photo: p.hero,
    line: "Roasted to order and shipped within 48 hours, from ₹1,100 a month.",
    lead: "Fresh beans every fortnight, roasted to order and shipped within 48 hours anywhere in India. Choose whole bean or ground for your method, and pause, skip or cancel before the next roast date.",
    facts: [["From", "₹1,100 / month"], ["Delivery", "Every fortnight"], ["Ships", "Within 48 h of roasting"], ["Commitment", "Pause or skip anytime"]],
    faq: [
      ["How do I pause?", "Reply to any roast-date email, or write to us before the next roast date."],
      ["Is shipping included?", "Yes, anywhere in India."],
    ],
  },
  {
    slug: "workshops",
    name: "Brew workshops",
    tag: "Weekends · small groups",
    roast: "#b0652f",
    photo: p.s.coffee,
    line: "Home espresso, a pour-over clinic and a monthly cupping, from ₹900.",
    lead: "Small classes at the brew bar: Home espresso 101 on Saturdays (dialling in, milk texture and cleaning your machine), a pour-over clinic on Sundays with three brewers side by side, and a cupping on the first Friday of the month where you taste six origins blind and score them like a buyer.",
    facts: [["Home espresso 101", "Sat 10:00 · ₹2,200"], ["Pour-over clinic", "Sun 11:00 · ₹1,500"], ["Cupping", "First Fri 18:00 · ₹900"], ["Group", "Up to 8"]],
    faq: [
      ["Do I need my own machine?", "No, we use ours; bring your own grinder settings and questions."],
      ["Can I cancel a workshop?", "Move or cancel up to 48 hours before for a full refund."],
    ],
  },
  {
    slug: "the-room",
    name: "The room & the oven",
    tag: "Long tables · bakes",
    roast: "#c98755",
    photo: p.about,
    line: "Long tables, fast Wi-Fi, plugs at every seat and bakes from the oven.",
    lead: "Long tables, fast Wi-Fi and plugs at every seat, with laptops welcome till 5 pm. From the oven: banana bread, cardamom buns and a basque cheesecake baked every morning. On Fridays, watch the baristas throw latte art, with a free cortado for the best rosetta.",
    facts: [["Wi-Fi", "Fast, free"], ["Laptops", "Till 5 pm"], ["Bakes", "Every morning"], ["Latte art", "Fridays"]],
    faq: [
      ["Can I work here all day?", "Laptops are welcome till 5 pm; after that the tables are for conversation."],
      ["Are the bakes eggless?", "The banana bread has an eggless version; ask at the counter."],
    ],
  },
];

export const origins: [string, string, number, string, string[], string][] = [
  ["Araku Valley", "Andhra Pradesh", 1100, "Honey", ["Red apple", "Caramel", "Spice"], "85"],
  ["Baba Budangiri", "Chikmagalur, Karnataka", 1450, "Natural", ["Jaggery", "Fig", "Cacao"], "86"],
  ["Hillside Estate", "Bababudan Hills", 1500, "Washed", ["Orange", "Black tea", "Honey"], "87"],
];

/* The roast curve: minute, bean temperature in °C, stage, bean colour. */
export const roast: [number, number, string, string][] = [
  [0, 25, "Green", "#9bb26b"],
  [4, 150, "Drying", "#d9c27a"],
  [7, 175, "Yellow to cinnamon", "#c98755"],
  [9.5, 196, "First crack", "#8a4a20"],
  [11, 208, "Drop: medium roast", "#4a2817"],
];

export const faq: Record<string, [string, string][]> = {
  "At the café": [
    ["When are you open?", "Every day, 7 am to 9 pm."],
    ["Can I bring my laptop?", "Yes, till 5 pm. There are plugs at every seat."],
    ["Do you take bookings?", "Only for workshops and groups of eight or more."],
  ],
  "Beans & subscriptions": [
    ["When do you roast?", "Every Tuesday. Subscriptions ship within 48 hours of roasting."],
    ["How do I pause or cancel?", "Before the next roast date, by email or from your roast-date email."],
    ["Do you ship outside India?", "Not yet."],
  ],
  "Food & allergies": [
    ["Do you have plant milk?", "Oat milk, at no extra charge."],
    ["Can you cater for allergies?", "Tell the counter. Our bakes contain wheat, dairy, eggs and nuts, and traces are possible in everything from our kitchen."],
  ],
};
