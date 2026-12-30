import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* CityHop: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("car-rental-03");
export const to = sitePaths("car-rental-03");

export const info: SiteInfo = {
  business: "CityHop",
  legalName: "CityHop Mobility Pvt. Ltd.",
  industry: "car-rentals",
  address: "80 Feet Road, Koramangala, Bengaluru 560034",
  city: "Bengaluru",
  phone: "+91 80 4718 3300",
  email: "support@cityhop.in",
  hours: [["Hubs", "Open 24/7"], ["In-app chat", "24/7, usually replies in 2 minutes"], ["Phone support", "8 am – 10 pm"]],
  updated: "1 December 2026",
  deposit: "A refundable deposit of ₹2,000 for hatchbacks and sedans or ₹5,000 for SUVs is collected when you book and refunded to source within 48 hours of the trip.",
};

export const links = [
  { label: "Cars & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

/** Prices: car type, what it is, from. */
export const prices: [string, string, string][] = [
  ["Hourly", "Any hatchback or sedan, fuel included", "₹249/hr"],
  ["Sedans", "Daily or weekly, fuel and cover included", "₹2,199/day"],
  ["SUVs", "Five and seven seaters", "₹2,899/day"],
  ["Premium", "Executive sedans and SUVs", "₹6,500/day"],
  ["Weekend coupés", "Friday evening to Monday morning", "₹9,900/day"],
];

/** Cities: name, cars, hub areas. */
export const cities: [string, string, string][] = [
  ["Bengaluru", "420 cars", "Koramangala, Whitefield, HSR"],
  ["Mumbai", "380 cars", "Andheri, Powai, Lower Parel"],
  ["Delhi NCR", "340 cars", "Gurugram, Noida, Saket"],
  ["Hyderabad", "260 cars", "HITEC City, Gachibowli"],
  ["Pune", "210 cars", "Baner, Kharadi, Viman Nagar"],
  ["Chennai", "150 cars", "OMR, Anna Nagar, T. Nagar"],
];

export const services: Service[] = [
  {
    slug: "hourly",
    name: "Hourly rentals",
    tag: "From ₹249 an hour",
    photo: p.s.sedan,
    line: "A car for a couple of hours: a furniture run, an airport drop or a day of errands.",
    lead: "Book a hatchback or sedan by the hour in the app, walk to the hub and tap Unlock. Fuel and insurance are included, and you park back at any CityHop hub in the same city. Most hourly trips are under four hours; after eight hours the daily price applies automatically.",
    facts: [["From", "₹249 an hour"], ["Fuel", "Included"], ["Insurance", "Included"], ["Return", "Any hub in the same city"], ["Deposit", "₹2,000, refunded within 48 hours"]],
    faq: [["Is there a minimum booking?", "One hour."], ["What if I'm late returning?", "Extend in the app. Late returns without an extension cost the hourly rate plus ₹100."]],
  },
  {
    slug: "daily-weekly",
    name: "Daily & weekly",
    tag: "From ₹2,199 a day",
    photo: p.s.suv,
    line: "Sedans and SUVs by the day or the week, with fuel and cover included.",
    lead: "For a weekend away or a week while your own car is in the workshop. Sedans start at ₹2,199 a day and SUVs at ₹2,899, with fuel and insurance included. Return the car with at least the fuel level you started with, or we top up at pump price plus ₹100.",
    facts: [["Sedans", "From ₹2,199 a day"], ["SUVs", "From ₹2,899 a day"], ["Fuel", "Included; return at the same level"], ["Deposit", "₹2,000 sedans · ₹5,000 SUVs"], ["Out of state", "Allowed; permits paid at the border"]],
    faq: [["Can I take the car out of Karnataka?", "Yes. Interstate permits are paid by you at the border; the app shows the amount."], ["Is a weekly rental cheaper?", "Yes, the app shows the weekly price when you pick seven days."]],
  },
  {
    slug: "premium-cars",
    name: "Premium cars",
    tag: "From ₹6,500 a day",
    photo: p.s.luxury,
    line: "Executive sedans and SUVs for a client visit, a wedding or a special weekend.",
    lead: "Our premium cars are newer, larger executive sedans and SUVs, kept at selected hubs in every city. They're booked and unlocked the same way as every CityHop car, with fuel and insurance included.",
    facts: [["From", "₹6,500 a day"], ["Hubs", "Selected hubs in all six cities"], ["Fuel", "Included"], ["Deposit", "₹5,000"], ["Drivers", "Licence held 1+ year"]],
    faq: [["Can someone else drive?", "Yes, if they're added and verified in the app before the trip."], ["Do premium cars come with a driver?", "No, every CityHop car is self-drive."]],
  },
  {
    slug: "weekend-coupes",
    name: "Weekend coupés",
    tag: "From ₹9,900 a day",
    photo: p.gallery[5],
    line: "A two-door coupé from Friday evening to Monday morning.",
    lead: "A small fleet of coupés for weekends only, collected after 5 pm on Friday and returned by 10 am on Monday. They live at our Koramangala, Powai and Gurugram hubs, and they go quickly, so book a week or two ahead.",
    facts: [["From", "₹9,900 a day"], ["When", "Friday 5 pm to Monday 10 am"], ["Hubs", "Koramangala, Powai, Gurugram"], ["Deposit", "₹5,000"], ["Drivers", "25+, licence held 3+ years"]],
    faq: [["Can I rent a coupé on a weekday?", "No, coupés are weekend-only."], ["Is fuel included?", "Yes. Return at the same level, as with every car."]],
  },
];

export const steps: [string, string][] = [
  ["Pick & pay", "Choose a car and hub, and pay by UPI or card. Your licence is verified once, in about 3 minutes."],
  ["Walk up & unlock", "Find the car at your hub and tap Unlock. The key is inside."],
  ["Drive & drop", "Fuel and cover are included. Park back at any CityHop hub."],
];

export const faq: Record<string, [string, string][]> = {
  "Getting started": [
    ["What documents do I need?", "A valid Indian driving licence held for at least a year, and Aadhaar or a passport. Verification takes about 3 minutes in the app."],
    ["Is there a first-trip offer?", "Yes, ₹500 off your first trip with the code CITYHOP500."],
  ],
  "Fuel & deposit": [
    ["Is fuel included?", "Yes on hourly, daily and weekly trips. Return with at least the same level, or we top up at pump price plus ₹100."],
    ["Is there a security deposit?", "₹2,000 for hatchbacks and sedans, ₹5,000 for SUVs, refunded to source within 48 hours."],
  ],
  "On the road": [
    ["Can I take the car out of the state?", "Yes. Interstate permits are paid by you at the border; we'll show the amount in the app."],
    ["What if something goes wrong?", "Chat with us in the app 24/7. Roadside help is included on every trip."],
  ],
};
