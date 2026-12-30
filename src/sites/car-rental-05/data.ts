import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* AirportGo: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("car-rental-05");
export const to = sitePaths("car-rental-05");

export const info: SiteInfo = {
  business: "AirportGo",
  legalName: "AirportGo",
  industry: "car-rentals",
  address: "Airport Approach Road, Shamshabad, Hyderabad 501218",
  city: "Hyderabad",
  phone: "+91 40 6600 1100",
  email: "rides@airportgo.in",
  hours: [["Pickups & drops", "24 × 7"], ["Help desk", "24 × 7 on phone and WhatsApp"], ["Airport", "Rajiv Gandhi International Airport, Hyderabad"]],
  updated: "1 December 2026",
  deposit: "No advance is needed. You pay the fixed fare after the ride by UPI, card or cash.",
};

export const links = [
  { label: "Fares & cars", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

/** Fixed fares between the airport and Hitech City, Gachibowli or Banjara Hills: car, seats and bags, fare. */
export const fares: [string, string, string][] = [
  ["Sedan", "3 passengers + 2 bags", "₹899"],
  ["SUV", "6 passengers + 4 bags", "₹1,399"],
  ["Premium", "3 passengers + 2 bags", "₹2,999"],
];

export const steps: [string, string][] = [
  ["Book with your flight number", "We track the flight and adjust for delays automatically."],
  ["Land and walk out", "Your driver's name, photo and plate arrive by SMS as you land."],
  ["Meet at the pillar", "Your driver waits at the arrivals exit with a yellow name board, and the car is at the pickup lane."],
  ["Pay at the end", "Fixed fare, no surge. Pay by UPI, card or cash when you arrive."],
];

export const services: Service[] = [
  {
    slug: "airport-pickup",
    name: "Airport pickup",
    tag: "From ₹899, fixed",
    photo: p.s.airport,
    line: "Your driver tracks your flight and waits at arrivals with a name board.",
    lead: "Book with your flight number once. If you land early, late or the flight changes, your driver is there anyway. Waiting is free for 60 minutes after landing on international flights and 30 minutes on domestic flights, and the fare you see is the fare you pay, tolls and airport parking included.",
    facts: [["Sedan", "₹899"], ["Free waiting", "60 min international · 30 min domestic"], ["Includes", "Tolls and airport parking"], ["Cancellation", "Free until your flight lands"]],
    faq: [["What if my flight is delayed?", "We track it live and the driver comes for the new time."], ["How do I find my driver?", "The SMS gives the driver's name, photo, plate and pillar number at the pickup lane."]],
  },
  {
    slug: "airport-drop",
    name: "Airport drop",
    tag: "From ₹899, fixed",
    photo: p.gallery[0],
    line: "A car at your door, timed for your flight with traffic in mind.",
    lead: "Tell us your flight and where to pick you up. We work back from the departure time with a margin for Hyderabad traffic, and send the driver's details the evening before. Fares are the same fixed fares as pickups.",
    facts: [["Sedan", "₹899"], ["Driver details", "Sent the evening before"], ["Includes", "Tolls"], ["Cancellation", "Free up to 2 hours before pickup"]],
    faq: [["How early will the car come?", "We plan for you to reach the airport two hours before a domestic flight and three before an international one, unless you ask otherwise."], ["Can I book a return as well?", "Yes, add the return flight in the same booking."]],
  },
  {
    slug: "suv-transfers",
    name: "SUV transfers",
    tag: "₹1,399, fixed",
    photo: p.s.suv,
    line: "Six passengers and four bags: families, groups and extra luggage.",
    lead: "For families and groups, our SUVs seat six with room for four large bags. Child seats for ages 1 to 6 are free; add them when you book and they'll be fitted before the driver leaves.",
    facts: [["Fare", "₹1,399"], ["Seats", "6 passengers + 4 bags"], ["Child seats", "Free, ages 1 to 6"], ["Includes", "Tolls and airport parking"]],
    faq: [["How many child seats can I add?", "Up to two."], ["Can I bring a pram?", "Yes, tell us when you book so we leave room."]],
  },
  {
    slug: "premium-transfers",
    name: "Premium transfers",
    tag: "₹2,999, fixed",
    photo: p.s.luxury,
    line: "An executive car with a senior driver, for business travel and late-night arrivals.",
    lead: "Premium transfers use our newest executive cars and our most experienced drivers. Many of our business clients book them for late-night arrivals. Every ride comes with a GST invoice for expense claims.",
    facts: [["Fare", "₹2,999"], ["Seats", "3 passengers + 2 bags"], ["Invoice", "GST invoice for business trips"], ["Includes", "Tolls, airport parking, water"]],
    faq: [["Can my company pay monthly?", "Yes, ask us about a corporate account."], ["Is the fare the same at night?", "Yes, fixed fares apply 24 × 7."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Fares": [
    ["Is the fare really fixed?", "Yes. The fare you see at booking is what you pay, including tolls and airport parking."],
    ["Where do fixed fares apply?", "Between the airport and Hitech City, Gachibowli and Banjara Hills. We quote other areas when you book."],
    ["How do I pay?", "After the ride, by UPI, card or cash."],
  ],
  "Flights & waiting": [
    ["What if my flight is delayed?", "We track it live. Waiting is free for 60 minutes after landing on international flights and 30 minutes on domestic."],
    ["Can I cancel?", "Free of charge until your flight lands."],
  ],
  "Children & luggage": [
    ["Do you have child seats?", "Free on request for ages 1 to 6. Add it when you book."],
  ],
};
