import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* RoadTrip Rentals: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("car-rental-02");
export const to = sitePaths("car-rental-02");

export const info: SiteInfo = {
  business: "RoadTrip Rentals",
  legalName: "RoadTrip Rentals",
  industry: "car-rentals",
  address: "Baner Road, Baner, Pune 411045",
  city: "Pune",
  phone: "+91 20 4855 2400",
  email: "hello@roadtriprentals.in",
  hours: [["Pickups & returns", "7 am – 9 pm, every day"], ["Trip planners", "9 am – 9 pm on WhatsApp"], ["Pickup cities", "Mumbai · Pune · Delhi · Bengaluru"]],
  updated: "1 December 2026",
  deposit: "Self-drive rentals need a refundable deposit of ₹10,000, refunded to your UPI within 24 hours of return.",
};

export const links = [
  { label: "Cars & trips", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

/** Cars: name, best for, per day. */
export const cars: [string, string, string, PhotoData][] = [
  ["Hatchback or sedan", "Two to four people, city and highway", "₹2,400", p.cta],
  ["7-seat 4×4 SUV", "Families, hills and long hauls", "₹5,200", p.tall],
  ["Coupé for two", "Highway cruising", "₹7,900", p.s.luxury],
  ["Convertible muscle car", "Sunset coastal drives", "₹9,500", p.s.suv],
];

/** Ready-made routes: name, stops, distance, days, suggested car. */
export const routes: [string, string, string, string, string][] = [
  ["Konkan Coast", "Mumbai → Alibaug → Ganpatipule → Goa", "620 km", "5 days", "Convertible or sedan"],
  ["Spiti Circuit", "Shimla → Kaza → Chandratal → Manali", "780 km", "9 days", "7-seat 4×4 SUV only"],
  ["Rann & Rajasthan", "Ahmedabad → Bhuj → Jaisalmer → Jodhpur", "1,050 km", "7 days", "SUV or sedan"],
];

export const services: Service[] = [
  {
    slug: "self-drive-cars",
    name: "Self-drive cars",
    tag: "From ₹2,400 a day",
    photo: p.tall,
    line: "Hatchbacks, sedans, 4×4 SUVs and a few fun cars, with 300 km a day included.",
    lead: "Pick up in Mumbai, Pune, Delhi or Bengaluru and drive as far as you like. Every rental includes 300 km a day, insurance and roadside help; after that it's ₹9 a km. Cars go out full and come back full, or we refill at pump price.",
    facts: [["From", "₹2,400 a day"], ["Included", "300 km a day, then ₹9 a km"], ["Fuel", "Full to full"], ["Deposit", "₹10,000, refunded to UPI within 24 hours"], ["Pickup", "Mumbai, Pune, Delhi, Bengaluru"]],
    faq: [["Can I drop the car in another city?", "Yes, between our four cities. We quote the one-way fee before you book."], ["Is insurance included?", "Yes, with roadside help anywhere in India."]],
  },
  {
    slug: "konkan-coast",
    name: "Konkan Coast route",
    tag: "620 km · 5 days",
    photo: p.gallery[2],
    line: "Mumbai to Goa the slow way: Alibaug, Ganpatipule and the beaches in between.",
    lead: "Five days down the coast from Mumbai to Goa, staying off the highway where you can. Our trip planner sends the day-by-day route, the ferry and fuel stops, and the places to eat, and we suggest a car to match. Drop the car in Goa and fly home, or drive it back.",
    facts: [["Distance", "620 km"], ["Days", "5"], ["Route", "Mumbai → Alibaug → Ganpatipule → Goa"], ["Suggested car", "Convertible or sedan"], ["Best season", "October to March"]],
    faq: [["Can I end the trip in Goa?", "Yes. A Goa drop-off is quoted before you book."], ["Do you book hotels?", "We suggest places to stay; you book them."]],
  },
  {
    slug: "spiti-circuit",
    name: "Spiti Circuit route",
    tag: "780 km · 9 days",
    photo: p.gallery[1],
    line: "Shimla to Manali through Kaza and Chandratal, in a hill-ready 4×4 with permit help.",
    lead: "Nine days through some of the highest roads in the country. We send only hill-ready 4×4 SUVs on this route, each given a full check before you leave, and we help you with the inner-line permits. The offline route pack has fuel stops and dhabas, because signal disappears after Kaza.",
    facts: [["Distance", "780 km"], ["Days", "9"], ["Route", "Shimla → Kaza → Chandratal → Manali"], ["Car", "7-seat 4×4 SUV only"], ["Season", "June to September"]],
    faq: [["Do I need a permit?", "Yes, for parts of the route. We help with the inner-line permits."], ["What if the road closes?", "Call us. We'll help you plan around it, and extra days are charged at the day rate."]],
  },
  {
    slug: "rann-rajasthan",
    name: "Rann & Rajasthan route",
    tag: "1,050 km · 7 days",
    photo: p.hero,
    line: "Ahmedabad to Jodhpur via the white desert at Bhuj and the fort city of Jaisalmer.",
    lead: "Seven days and just over a thousand kilometres of desert road, from Ahmedabad through Bhuj and the Rann to Jaisalmer and Jodhpur. Most people take an SUV for the space; a sedan is fine on the main roads. Start from our Delhi or Mumbai hubs and add a day each way.",
    facts: [["Distance", "1,050 km"], ["Days", "7"], ["Route", "Ahmedabad → Bhuj → Jaisalmer → Jodhpur"], ["Suggested car", "SUV or sedan"], ["Best season", "November to February"]],
    faq: [["Which hub should I start from?", "Delhi or Mumbai, adding a driving day each way."], ["Are there long stretches without fuel?", "Some. The route pack marks every fuel stop."]],
  },
  {
    slug: "trip-add-ons",
    name: "Trip add-ons",
    tag: "From ₹1,200 a day",
    photo: p.gallery[4],
    line: "Rooftop tent, permit help and an offline route pack for the wild bits.",
    lead: "A few extras make a long trip easier. The rooftop tent sleeps two and sets up in three minutes. Our team handles inner-line permits for Spiti and Ladakh. The offline route pack has GPX routes, fuel stops and dhabas that work without signal.",
    facts: [["Rooftop tent", "₹1,200 a day · sleeps two"], ["Permit help", "Spiti and Ladakh inner-line permits"], ["Offline route pack", "GPX routes, fuel stops and dhabas"], ["Cooler box", "Free on request"]],
    faq: [["Can I add a tent to any car?", "To SUVs only."], ["Is the route pack free?", "Yes, with every rental of three days or more."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Renting": [
    ["What do I need to rent?", "A driving licence held for at least a year, Aadhaar or passport, and the ₹10,000 deposit by UPI."],
    ["How much is the deposit?", "₹10,000, refunded to your UPI within 24 hours of return."],
    ["What about fuel?", "Full to full. Return it topped up, or we refill at pump price."],
  ],
  "Kilometres & routes": [
    ["How many kilometres are included?", "300 km a day; ₹9 per km after that."],
    ["Can I take any car to the mountains?", "No. Only hill-ready cars go to Ladakh and Spiti, with a 4×4 check before you leave."],
  ],
  "Planning": [
    ["Can you plan my trip?", "Yes. Tell us where you're headed and a trip planner replies within 2 hours with a car, a route and a price."],
  ],
};
