import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Elite Chauffeurs: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("car-rental-04");
export const to = sitePaths("car-rental-04");

export const info: SiteInfo = {
  business: "Elite Chauffeurs",
  legalName: "Elite Chauffeurs",
  industry: "car-rentals",
  address: "Lodhi Road, New Delhi 110003",
  city: "New Delhi",
  phone: "+91 11 4100 9900",
  email: "concierge@elitechauffeurs.in",
  hours: [["Bookings & duty manager", "24 hours, every day"], ["Office", "Mon – Sat, 9 am – 7 pm"], ["Area", "New Delhi & NCR, outstation on request"]],
  updated: "1 December 2026",
  deposit: "Weddings, events and outstation trips are confirmed with an advance of 30%, adjusted against the final invoice.",
};

export const links = [
  { label: "Services & rates", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

/** Fleet: car, use and seats, rate. */
export const fleet: [string, string, string, PhotoData][] = [
  ["Executive saloon", "Executive · up to 3 guests", "₹18,000 / 8 hrs", p.gallery[3]],
  ["Sport saloon", "Up to 3 guests", "₹24,000 / 8 hrs", p.gallery[0]],
  ["Stretch limousine", "Celebrations · up to 8 guests", "₹42,000 / 6 hrs", p.gallery[1]],
  ["Vintage 1950s limousine", "Weddings · bride & groom", "₹55,000 / event", p.gallery[4]],
];

/** Indicative rates for standard cars: trip, includes, rate. */
export const rates: [string, string, string][] = [
  ["Airport transfer", "IGI to central Delhi, Gurugram or Noida", "₹3,500"],
  ["Half day", "4 hours / 40 km", "₹6,000"],
  ["Full day", "8 hours / 80 km", "₹10,500"],
  ["Full day, luxury SUV", "8 hours / 80 km", "₹16,000"],
];

export const services: Service[] = [
  {
    slug: "airport-transfers",
    name: "Airport transfers",
    tag: "From ₹3,500",
    photo: p.s.airport,
    line: "Meet-and-greet at IGI arrivals with a name card; your flight tracked live.",
    lead: "Your chauffeur tracks your flight, waits at IGI arrivals with a name card and takes your bags to the car. If you land early or late, the pickup moves with you. Departures are timed from your door with traffic in mind, never cut fine.",
    facts: [["From", "₹3,500"], ["Waiting", "60 minutes free after landing"], ["Includes", "Chauffeur, fuel, taxes, name-card greeting"], ["Billed at cost", "Tolls and airport parking"]],
    faq: [["What if my flight is delayed?", "We track it live, so your chauffeur arrives for the new time at no extra cost."], ["Where will the chauffeur meet me?", "At the arrivals exit of your terminal, holding a name card."]],
  },
  {
    slug: "corporate-roadshows",
    name: "Corporate roadshows",
    tag: "From ₹10,500 a day",
    photo: p.gallery[2],
    line: "One car and one chauffeur for a full day of meetings across Delhi and Gurugram.",
    lead: "For investor days, client visits and board meetings, one chauffeur stays with you all day, plans the route between meetings and waits outside each one. Every corporate chauffeur signs a confidentiality agreement, and we send one GST invoice at the end of the month.",
    facts: [["Full day", "From ₹10,500 · 8 hours / 80 km"], ["Luxury SUV", "₹16,000 a day"], ["Billing", "Monthly GST invoice for companies"], ["Confidentiality", "NDA signed by every chauffeur"]],
    faq: [["Can we book several cars for a delegation?", "Yes. A duty manager coordinates all the cars on the day."], ["Can the day run over eight hours?", "Yes, extra hours are billed by the hour."]],
  },
  {
    slug: "weddings-events",
    name: "Weddings & events",
    tag: "From ₹42,000",
    photo: p.gallery[1],
    line: "Weddings, galas and dinners: a stretch limousine or a 1950s vintage car, and a chauffeur who waits however late.",
    lead: "For a wedding, take our 1950s vintage limousine for the couple, with a stretch limousine or executive saloons for the family. For galas and dinners, your chauffeur drops you at the door and waits, however late it runs. Décor can be arranged on request.",
    facts: [["Stretch limousine", "₹42,000 / 6 hours · up to 8 guests"], ["Vintage limousine", "₹55,000 / event · bride & groom"], ["Advance", "30%, adjusted against the invoice"], ["Waiting", "Included for the booked hours"]],
    faq: [["How early should we book for a wedding?", "Three to six months ahead for November to February dates."], ["Can you decorate the car?", "Yes, on request, quoted with the booking."]],
  },
  {
    slug: "hourly-hire",
    name: "Hourly & daily hire",
    tag: "From ₹6,000",
    photo: p.gallery[5],
    line: "A car and chauffeur by the half day or full day, for shopping, guests or a day in the city.",
    lead: "Book a car and chauffeur for four or eight hours and use it however you like: shopping, family visits, hosting guests in the city. The rate includes the chauffeur, fuel and taxes; tolls and parking are billed at cost.",
    facts: [["Half day", "₹6,000 · 4 hours / 40 km"], ["Full day", "₹10,500 · 8 hours / 80 km"], ["Luxury SUV", "₹16,000 · 8 hours / 80 km"], ["Billed at cost", "Tolls and parking"]],
    faq: [["What happens if we go over the hours?", "Extra time and kilometres are billed at the rates in your confirmation."], ["Can I choose the car?", "Yes, from the fleet, subject to availability."]],
  },
  {
    slug: "outstation",
    name: "Outstation trips",
    tag: "Quoted on request",
    photo: p.s.suv,
    line: "Agra, Jaipur, the hills or a family function: a chauffeur-driven car for the whole trip.",
    lead: "For trips out of Delhi, we quote a fixed price for the car, the chauffeur and his stay, so there are no surprises. Popular trips are Agra and Jaipur for the day, and the hills for a long weekend.",
    facts: [["Price", "Fixed quote before you book"], ["Includes", "Car, chauffeur, fuel, chauffeur's stay"], ["Advance", "30%"], ["Billed at cost", "Tolls, parking, state permits"]],
    faq: [["How is the price worked out?", "By distance and days. You get a fixed quote before you book."], ["Where does the chauffeur stay?", "We arrange and pay for it."]],
  },
];

export const standards: [string, string][] = [
  ["Punctuality", "Your chauffeur arrives 15 minutes early, every time."],
  ["Discretion", "Every chauffeur signs a confidentiality agreement."],
  ["Presentation", "Black suit, polished shoes and a car detailed before every trip."],
  ["Comfort", "Chilled water, Wi-Fi, chargers and today's papers in the back seat."],
];

export const faq: Record<string, [string, string][]> = {
  "Booking": [
    ["How do I book?", "Call us any time or send the form. A duty manager confirms every request personally within 15 minutes."],
    ["What do the rates include?", "The chauffeur, fuel and taxes. Tolls and parking are billed at cost."],
  ],
  "Chauffeurs": [
    ["Who are your chauffeurs?", "Police-verified, uniformed and multilingual, with an average of 11 years behind the wheel and defensive-driving training every year."],
    ["Can I request the same chauffeur again?", "Yes, we'll do our best to send the chauffeur you know."],
  ],
  "Weddings & events": [
    ["Do you need an advance?", "Yes, 30% for weddings, events and outstation trips, adjusted against the invoice."],
  ],
};
