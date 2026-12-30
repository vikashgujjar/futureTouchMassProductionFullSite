import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* DriveLux: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("car-rental-01");
export const to = sitePaths("car-rental-01");

export const info: SiteInfo = {
  business: "DriveLux",
  legalName: "DriveLux Mobility",
  industry: "car-rentals",
  address: "Worli Sea Face, Mumbai 400030 (showroom by appointment)",
  city: "Mumbai",
  phone: "+91 22 6611 2200",
  email: "concierge@drivelux.in",
  hours: [["Showroom", "10 am – 8 pm, by appointment"], ["Concierge", "24 hours, every day"], ["Cities", "Mumbai · Delhi · Goa"]],
  updated: "1 December 2026",
  deposit: "Every rental needs a refundable security deposit of ₹1 lakh to ₹3 lakh depending on the car, held on your credit card and released within 48 hours of return.",
};

export const links = [
  { label: "Fleet & rates", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

/** Fleet with per-day rates: class, power, seats, rate. Models vary by city. */
export const fleet: [string, string, string, string, PhotoData][] = [
  ["Open-top grand tourer", "503 hp", "2+2", "₹1,45,000", p.gallery[1]],
  ["Italian V8 coupé", "612 hp", "2+2", "₹1,80,000", p.s.luxury],
  ["Performance saloon", "617 hp", "4", "₹95,000", p.gallery[4]],
  ["Seven-seat luxury SUV", "400 hp", "7", "₹45,000", p.s.suv],
];

export const services: Service[] = [
  {
    slug: "grand-tourers",
    name: "Grand tourers & coupés",
    tag: "From ₹95,000 a day",
    photo: p.gallery[1],
    line: "An open-top grand tourer, a V8 coupé or a four-seat performance saloon, by the day.",
    lead: "Our sports fleet is for the weekend you have been planning for months: a coastal drive out of Mumbai, a run to Alibaug, or an evening arrival you want people to remember. Every car comes detailed and fuelled, with 250 km a day included and zero-depreciation insurance that limits what you pay for damage to ₹25,000.",
    facts: [["From", "₹95,000 a day"], ["Included", "250 km a day"], ["Insurance", "Zero depreciation, ₹25,000 maximum liability"], ["Deposit", "₹2 lakh – ₹3 lakh, held on card"], ["Drivers", "25+, licence held 3+ years"]],
    faq: [["Can I take a coupé on the expressway?", "Yes. Stay within the speed limit and the state, and tell us if you plan to leave Maharashtra."], ["Can a second person drive?", "Yes, free of charge, if they meet the same age and licence rules."]],
  },
  {
    slug: "luxury-suvs",
    name: "Luxury SUVs",
    tag: "From ₹45,000 a day",
    photo: p.s.suv,
    line: "Seven seats, room for luggage, and the comfort you want for a family weekend.",
    lead: "Our luxury SUVs seat seven with room for a week of luggage. They are the car most families choose for a Goa week or a drive to the hills, and the easiest way into DriveLux if you have not rented with us before. Rent three days or more and kilometres within the state are unlimited.",
    facts: [["From", "₹45,000 a day"], ["Seats", "7"], ["Included", "250 km a day; unlimited within the state on 3+ days"], ["Deposit", "₹1 lakh, held on card"], ["Drivers", "25+, licence held 3+ years"]],
    faq: [["Can you fit child seats?", "Yes, free on request. Tell us the child's age when you book."], ["Do you deliver in Goa?", "Yes, to your hotel or villa, or to the airport."]],
  },
  {
    slug: "membership",
    name: "Membership",
    tag: "From ₹1,20,000 a year",
    photo: p.gallery[0],
    line: "Pay per rental with Silver, or join Platinum for the full fleet, same-day delivery and all three cities.",
    lead: "Most of our clients rent a few times a year, so membership is optional. Silver is free: you pay per rental from the standard fleet in Mumbai with 48 hours' notice. Platinum costs ₹1,20,000 a year and opens the full fleet, same-day delivery and rentals in Mumbai, Delhi and Goa. Concierge membership is by invitation for clients who rent often.",
    facts: [["Silver", "Free · pay per rental · Mumbai · 48 hours' notice"], ["Platinum", "₹1,20,000 a year · full fleet · same-day delivery · all three cities"], ["Concierge", "By invitation · guaranteed availability · airport handover"]],
    faq: [["Can I rent without being a member?", "Yes. Every new client starts on Silver, which is free."], ["Is the Platinum fee refundable?", "No, but you can move to Silver at any renewal."]],
  },
  {
    slug: "doorstep-delivery",
    name: "Doorstep delivery",
    tag: "Free within city limits",
    photo: p.s.chauffeur,
    line: "We bring the car to your home, hotel or airport gate, detailed and fuelled, and collect it after.",
    lead: "You never come to us unless you want to. A DriveLux concierge brings the car to your home, office, hotel or the airport, walks you round it, checks your licence and hands over the key. When you are done, we collect it from wherever you are. Delivery is free within city limits; outside them we quote before you book.",
    facts: [["Within city limits", "Free"], ["Outside city limits", "Quoted before booking"], ["Handover", "About 15 minutes, with licence check"], ["Collection", "From wherever you finish"]],
    faq: [["How early do I need to book delivery?", "48 hours ahead on Silver, same day on Platinum, subject to the car being free."], ["Can you deliver to the airport?", "Yes, to the departures or arrivals kerb."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Renting": [
    ["What do I need to rent?", "A valid driving licence held for at least three years, a government ID and a credit card for the security deposit. Minimum age is 25."],
    ["How much is the security deposit?", "From ₹1 lakh to ₹3 lakh depending on the car, held on your card and released within 48 hours of return."],
    ["Can I add a second driver?", "Yes, free of charge, as long as they meet the same licence and age requirements."],
  ],
  "Kilometres & insurance": [
    ["How many kilometres are included?", "250 km a day. On rentals of three days or more, kilometres within the state are unlimited."],
    ["What does the insurance cover?", "Every rental has zero-depreciation insurance. The most you pay for damage is ₹25,000."],
  ],
  "Delivery": [
    ["Where do you deliver?", "To your home, hotel, office or the airport in Mumbai, Delhi and Goa. Free within city limits."],
    ["Can I see the car first?", "Yes. Book a private viewing at our Worli Sea Face showroom."],
  ],
};
