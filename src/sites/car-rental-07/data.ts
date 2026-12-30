import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* GreenMile EV Rentals: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("car-rental-07");
export const to = sitePaths("car-rental-07");

export const info: SiteInfo = {
  business: "GreenMile EV Rentals",
  legalName: "GreenMile EV Rentals",
  industry: "car-rentals",
  address: "Baner Road, Baner, Pune 411045",
  city: "Pune",
  phone: "+91 20 4912 6600",
  email: "drive@greenmile.in",
  hours: [["Hubs", "8 am – 9 pm, every day"], ["Roadside & charging help", "24 hours"], ["Hubs", "Baner, Kalyani Nagar · BKC, Powai"]],
  updated: "1 December 2026",
  deposit: "A refundable deposit of ₹5,000 (₹15,000 for premium EVs) is held when you book and released within 48 hours of return.",
};

export const links = [
  { label: "EVs & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

/** EVs: type, certified range, 10–80% fast charge, per day. */
export const evs: [string, string, string, string][] = [
  ["Compact electric SUV", "437 km", "56 min", "₹2,600"],
  ["Electric crossover", "461 km", "60 min", "₹3,200"],
  ["Sport electric sedan", "650 km", "26 min", "₹8,400"],
  ["Luxury electric sedan", "550 km", "32 min", "₹9,900"],
];

export const hubs: [string, string][] = [["Baner", "Pune"], ["Kalyani Nagar", "Pune"], ["BKC", "Mumbai"], ["Powai", "Mumbai"]];

export const tips: [string, string][] = [
  ["Charge overnight", "Plug into any 15 A socket for a full charge by morning. The cable is in the boot."],
  ["Use fast chargers on trips", "20 to 80% in about 40 minutes. Our app shows chargers on your route."],
  ["Drive in Eco mode", "Regenerative braking adds range every time you slow down."],
  ["Return at 20% or more", "No need to bring it back full, just above 20%."],
];

export const services: Service[] = [
  {
    slug: "city-evs",
    name: "City EVs",
    tag: "From ₹2,600 a day",
    photo: p.s.suv,
    line: "Compact electric SUVs and crossovers with 430–460 km of certified range.",
    lead: "Our everyday EVs are compact SUVs and crossovers: quiet, easy to park and comfortable for four. Each leaves the hub fully charged with a charging card, and you can return it at any charge above 20% with no extra fee. Real-world range is usually about 80% of the certified figure.",
    facts: [["From", "₹2,600 a day"], ["Certified range", "437–461 km"], ["Fast charge, 10–80%", "About 1 hour"], ["Return", "At 20% or more, no fee"], ["Deposit", "₹5,000"]],
    faq: [["Can I charge at home?", "Yes, from any 15 A socket overnight. The cable is in the boot."], ["Who pays for charging?", "Charging at our hubs is free. Public fast charging is billed at cost through the app."]],
  },
  {
    slug: "premium-evs",
    name: "Premium EVs",
    tag: "From ₹8,400 a day",
    photo: p.s.luxury,
    line: "Electric sport and luxury sedans with 550–650 km of range and the fastest charging we offer.",
    lead: "For a special weekend or an important client, our premium electric sedans charge from 10 to 80% in under half an hour and have the longest range in the fleet. They're kept at BKC and Kalyani Nagar.",
    facts: [["From", "₹8,400 a day"], ["Certified range", "550–650 km"], ["Fast charge, 10–80%", "26–32 minutes"], ["Hubs", "BKC and Kalyani Nagar"], ["Deposit", "₹15,000"]],
    faq: [["Do premium EVs need a longer handover?", "About 15 minutes, to cover the driver-assist features."], ["Can I take one out of the city?", "Yes, as with every GreenMile car."]],
  },
  {
    slug: "long-trips",
    name: "Long trips",
    tag: "Route planned for you",
    photo: p.gallery[4],
    line: "Tell us where you're going and we send charging stops with café and toilet info.",
    lead: "Pune–Mumbai, Mumbai–Nashik or a weekend in the hills: tell us the route and we send a plan with charging stops, how long each will take and what's nearby to eat. Your charging card works at public fast chargers along the way, billed at cost through the app.",
    facts: [["Route plan", "Free with every trip over 200 km"], ["Charging stops", "With café and toilet info"], ["Public charging", "Billed at cost through the app"], ["Help", "24-hour roadside and charging line"]],
    faq: [["How far can I go on one charge?", "Between 250 and 450 km depending on the car, the speed and how much you use the AC."], ["Can I take it out of the city?", "Yes. Popular routes such as Pune–Mumbai have fast chargers along the way."]],
  },
  {
    slug: "first-time-ev",
    name: "First time in an EV",
    tag: "10-minute handover",
    photo: p.about,
    line: "A 10-minute handover on regenerative braking, charging and the app.",
    lead: "If you've never driven an electric car, our team walks you through it at the hub: how regenerative braking works, how to charge at home and on the road, and what the range number really means. It takes ten minutes, and most people are relaxed by the first junction.",
    facts: [["Handover", "10 minutes at the hub"], ["Covers", "Regen braking, charging, the app"], ["Range planning", "We plan your stops"], ["Help", "24-hour line"]],
    faq: [["Is an EV harder to drive?", "No. It's automatic, and quieter and smoother than most petrol cars."], ["What if I run low on charge?", "Call us. We'll guide you to the nearest charger or arrange help."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Charging": [
    ["Who pays for charging?", "Charging at our hubs is free. Public fast charging is billed at cost through the app."],
    ["Do I have to return it full?", "No, just above 20%. We charge it, with no extra fee."],
  ],
  "Range": [
    ["How far can I go on one charge?", "Between 250 and 450 km depending on the car, the speed and how much you use the AC."],
    ["Why is real-world range lower?", "Certified figures are measured in test conditions. Expect about 80% on the road."],
  ],
  "Renting": [
    ["Where can I pick up?", "Baner and Kalyani Nagar in Pune, and BKC and Powai in Mumbai."],
    ["Is there a deposit?", "₹5,000, or ₹15,000 for premium EVs, released within 48 hours of return."],
  ],
};
