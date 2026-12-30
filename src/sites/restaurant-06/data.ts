import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Green Bowl Kitchen: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("restaurant-06");
export const to = sitePaths("restaurant-06");

export const info: SiteInfo = {
  business: "Green Bowl Kitchen",
  legalName: "Green Bowl Kitchen",
  industry: "restaurants",
  address: "Baner Road, Baner, Pune 411045",
  city: "Pune",
  phone: "+91 20 6700 4412",
  email: "hello@greenbowl.in",
  hours: [["Every day", "11 am – 10 pm"], ["Kitchens", "Baner · Aundh · Hinjewadi"], ["Plan swaps", "Till 9 pm the night before"]],
  updated: "1 December 2026",
  deposit: "Meal plans are paid weekly in advance and can be paused or skipped for any week before Sunday 9 pm. Office packs are invoiced after delivery.",
};

export const links = [
  { label: "Menu & meal plans", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  tag: string;
  colour: string;
  photo: PhotoData;
  line: string;
  lead: string;
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "build-a-bowl",
    name: "Build a bowl",
    tag: "From ₹249",
    colour: "#2e9e49",
    photo: p.hero,
    line: "Pick a base, a protein, toppings and a dressing; calories and macros add up as you go.",
    lead: "Every bowl starts at ₹249 with a base of brown rice, quinoa, millet pulao or spinach and kale. Add a protein, toppings and a house dressing, and the calories, protein and price add up as you build, with gluten, dairy and nuts flagged on every item.",
    facts: [["Starts at", "₹249"], ["Proteins", "Paneer · chicken · tofu · falafel"], ["Toppings", "Six, from ₹15"], ["Dressings", "Three, free"]],
    faq: [
      ["Can I make it vegan?", "Yes: chilli tofu or falafel, with sesame-ginger or lemon tahini dressing."],
      ["Are the calories exact?", "They're calculated from our recipes by weight, so treat them as a close guide."],
    ],
  },
  {
    slug: "signature-bowls",
    name: "Signature bowls",
    tag: "Four favourites",
    colour: "#8e4585",
    photo: p.gallery[1],
    line: "Poke Power, Garden Glow, Harvest Grain and the Berry Recovery smoothie.",
    lead: "The four our regulars order most: Poke Power, high in protein; Garden Glow, fully vegan; Harvest Grain for after a workout; and a Berry Recovery smoothie.",
    facts: [["Poke Power", "540 kcal · ₹449"], ["Garden Glow", "380 kcal · ₹369"], ["Harvest Grain", "610 kcal · ₹429"], ["Berry Recovery", "290 kcal · ₹249"]],
    faq: [
      ["Can I swap something in a signature bowl?", "Yes, one swap at no charge."],
      ["Which is the lightest?", "Garden Glow, at 380 kcal."],
    ],
  },
  {
    slug: "meal-plans",
    name: "Weekly meal plans",
    tag: "5 or 10 bowls a week",
    colour: "#f7c948",
    photo: p.gallery[3],
    line: "Weekday lunches, or lunch and dinner, delivered; pause or skip any week.",
    lead: "Five bowls a week for weekday lunches delivered by noon, or ten for lunch and dinner Monday to Friday. Swap bowls up to 9 p.m. the night before, and pause or skip any week.",
    facts: [["5 bowls / week", "₹1,995"], ["10 bowls / week", "₹3,690"], ["Lunch delivered", "By noon"], ["Swaps", "Till 9 pm the night before"]],
    faq: [
      ["How do I skip a week?", "Message us before Sunday 9 pm and that week isn't charged."],
      ["Do the bowls repeat?", "You choose each day's bowl, or we rotate the menu for you."],
    ],
  },
  {
    slug: "office-pack",
    name: "Office pack",
    tag: "15+ bowls · one invoice",
    colour: "#f28c28",
    photo: p.gallery[4],
    line: "Fifteen or more bowls for your team at ₹169 a bowl, on one invoice.",
    lead: "Fifteen or more bowls for your team at ₹169 a bowl, with each person choosing their own from a set menu. Delivered together, labelled by name, and billed on one GST invoice.",
    facts: [["Price", "₹169 / bowl"], ["Minimum", "15 bowls"], ["Labels", "By name"], ["Billing", "One GST invoice"]],
    faq: [
      ["How much notice do you need?", "Order by 6 pm for the next day's lunch."],
      ["Can people choose their own bowls?", "Yes, from a set menu of six, through one shared link."],
    ],
  },
  {
    slug: "pickup-and-delivery",
    name: "Pickup & delivery",
    tag: "Three kitchens · Pune West",
    colour: "#1f8a7a",
    photo: p.tall,
    line: "Collect from Baner, Aundh or Hinjewadi, or get it delivered within 6 km.",
    lead: "Order ahead and collect from our kitchens in Baner, Aundh or Hinjewadi, or get your bowl delivered within 6 km of any of them, in compostable packaging. Deliveries in Pune West take about 25 minutes on average.",
    facts: [["Kitchens", "3"], ["Delivery radius", "6 km"], ["Average delivery", "25 min"], ["Packaging", "100% compostable"]],
    faq: [
      ["Is there a delivery charge?", "Free above ₹399; ₹40 below that."],
      ["Can I return the bowl?", "No need: it's compostable, so it goes in your wet-waste bin."],
    ],
  },
];

/* The house bowl, and the four proteins of the picker: id, name, kcal, protein (g), price, layer colour. */
export const houseBowl = { kcal: 455, protein: 14, price: 299 };
export const proteins: [string, string, number, number, number, string][] = [
  ["paneer", "Grilled paneer", 260, 18, 80, "#f3e2b8"],
  ["chicken", "Tandoori chicken", 220, 31, 110, "#d0612f"],
  ["tofu", "Chilli tofu", 180, 16, 70, "#e9c46a"],
  ["falafel", "Chickpea falafel", 240, 10, 60, "#9a6b2f"],
];

/* The jar's layers, bottom to top. */
export const layers: [string, string, string][] = [
  ["Mint-coriander yoghurt", "#e6f2dc", "8%"],
  ["Brown rice", "#d8b98a", "22%"],
  ["Baby spinach & kale", "#2e9e49", "20%"],
  ["Protein", "#d0612f", "16%"],
  ["Sweet potato & corn", "#f28c28", "14%"],
];

/* Farm to bowl in 24 hours. */
export const route: [string, string, string][] = [
  ["6 am", "Picked", "Greens and vegetables picked at our partner farms in Nashik."],
  ["2 pm", "On the road", "Chilled truck to our kitchens in Pune West."],
  ["7 am", "Prepped", "Washed, chopped and cooked in the morning."],
  ["12 pm", "In your bowl", "Built to order, about 25 minutes from you."],
];

export const faq: Record<string, [string, string][]> = {
  "Ordering": [
    ["Where do you deliver?", "Within 6 km of our Baner, Aundh and Hinjewadi kitchens, in compostable bowls."],
    ["When are you open?", "Every day, 11 am to 10 pm."],
    ["Is there a delivery charge?", "Free above ₹399; ₹40 below that."],
  ],
  "Nutrition & allergies": [
    ["Are your bowls gluten-free?", "Most are. Every item lists its allergens, and gluten, dairy and nuts are flagged as you build. Our kitchens handle all of them, so traces are possible."],
    ["Can I see the nutrition info?", "Yes. Calories, protein, carbs and fat are shown for every bowl and add up as you build."],
  ],
  "Meal plans": [
    ["Can I pause my plan?", "Yes, any week, if you tell us before Sunday 9 pm."],
    ["Can I change tomorrow's bowl?", "Up to 9 pm the night before."],
  ],
};
