import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Royal Wedding Cars: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("car-rental-08");
export const to = sitePaths("car-rental-08");

export const info: SiteInfo = {
  business: "Royal Wedding Cars",
  legalName: "Royal Wedding Cars",
  industry: "car-rentals",
  address: "C-Scheme, Jaipur, Rajasthan 302001",
  city: "Jaipur",
  phone: "+91 141 237 8899",
  email: "bookings@royalweddingcars.in",
  hours: [["Enquiries", "10 am – 7 pm, every day"], ["Garage visits", "By appointment"], ["Wedding season", "November to February"]],
  updated: "1 December 2026",
  deposit: "A date is held with an advance of 25% of the package, adjusted against the final amount.",
};

export const links = [
  { label: "Cars & packages", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

/** The collection: car, colour and seats, note. */
export const collection: [string, string, string, PhotoData][] = [
  ["1967 classic coupé", "Candy-apple red · seats 2", "The couple's favourite for photographs.", p.tall],
  ["1966 fastback", "White with blue stripes · seats 2", "For the groom who wants a little drama.", p.gallery[1]],
  ["Vintage convertible", "Ivory, roof down · seats 2", "Our most-booked car for the baraat.", p.hero],
  ["Chrome-finned classic", "Ruby red · seats 4", "Perfect for a sunset vidaai.", p.gallery[5]],
];

export const day: [string, string][] = [
  ["Morning", "The car arrives at the bride's home, decorated with fresh flowers."],
  ["Baraat", "The procession, with the chauffeur at walking pace."],
  ["Portraits", "Couple portraits with the car at your photographer's location."],
  ["Vidaai", "A grand exit from the venue to your new home."],
];

export const services: Service[] = [
  {
    slug: "shagun-package",
    name: "Shagun",
    tag: "₹35,000",
    photo: p.tall,
    line: "One vintage car for four hours, with ribbon and rose décor and a uniformed chauffeur.",
    lead: "Our simplest package and the most popular for small weddings: one car from the collection for four hours, dressed with ribbons and roses, and a uniformed chauffeur. Most couples use it for the baraat or the vidaai.",
    facts: [["Price", "₹35,000"], ["Cars", "One vintage car"], ["Time", "4 hours"], ["Décor", "Ribbon & rose"], ["Chauffeur", "Uniformed"]],
    faq: [["Can we add hours?", "Yes, extra hours are quoted with the booking."], ["Can we choose the car?", "Yes, from the collection, subject to the date."]],
  },
  {
    slug: "maharaja-package",
    name: "Maharaja",
    tag: "₹85,000",
    photo: p.gallery[3],
    line: "The couple's car plus two family cars, full fresh-flower décor and a toast at the vidaai.",
    lead: "Three cars for the big day: a vintage car for the couple and two classics for family. All three are dressed in fresh flowers, our florist works from your colour palette, and we stop on the route for your photographer. At the vidaai, there's a champagne toast by the car.",
    facts: [["Price", "₹85,000"], ["Cars", "Couple car + 2 family cars"], ["Décor", "Full fresh-flower, to your palette"], ["Extras", "Champagne toast · photographer stop"], ["Backup", "Spare classic and mechanic follow"]],
    faq: [["Can the décor match our theme?", "Yes. Our florist works from your colour palette."], ["Can we replace the champagne?", "Of course, with a non-alcoholic toast."]],
  },
  {
    slug: "rajwada-package",
    name: "Rajwada",
    tag: "₹1,60,000",
    photo: p.gallery[2],
    line: "A three-day convoy for the mehendi, the baraat and the reception, with custom décor and a coordinator.",
    lead: "For weddings over several days. A convoy of classics covers the mehendi, baraat and reception, each day dressed to its own theme. A dedicated coordinator plans the timings with your planner and is with the cars on every day.",
    facts: [["Price", "₹1,60,000"], ["Days", "Three: mehendi, baraat, reception"], ["Décor", "Custom, to your theme"], ["Coordinator", "Dedicated, on every day"], ["Backup", "Spare classic and mechanic follow"]],
    faq: [["How many cars are in the convoy?", "Usually four to six, planned with you."], ["Can the days be in different cities?", "Yes, transport between cities is charged at cost."]],
  },
  {
    slug: "outstation-weddings",
    name: "Weddings outside Jaipur",
    tag: "Transit at cost",
    photo: p.gallery[4],
    line: "Udaipur, Jodhpur and Delhi NCR, with the cars brought on covered transporters.",
    lead: "Destination wedding in Udaipur or Jodhpur, or at home in Delhi NCR? We bring the cars on covered transporters so they arrive spotless, with a mechanic and a backup car. Any package can travel; transit is charged at cost.",
    facts: [["Cities", "Udaipur, Jodhpur, Delhi NCR"], ["Transport", "Covered transporters"], ["Transit", "Charged at cost"], ["Backup", "Spare classic and mechanic"]],
    faq: [["How far ahead should we book?", "Six to nine months for wedding season dates."], ["Do you go to other cities?", "Ask us; we quote other cities case by case."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Booking": [
    ["How far ahead should we book?", "Wedding season (November to February) books 6–9 months ahead. Off-season dates are often available within a month."],
    ["How do we hold a date?", "With an advance of 25% of the package, adjusted against the final amount."],
  ],
  "The cars": [
    ["What happens if a car breaks down?", "A backup classic and a mechanic follow every convoy."],
    ["Can we see the cars first?", "Yes, visit our garage in C-Scheme by appointment."],
  ],
  "Décor & travel": [
    ["Can the décor match our theme?", "Yes. Our florist works from your colour palette; Maharaja and Rajwada include custom décor."],
    ["Do you travel outside Jaipur?", "Yes: Udaipur, Jodhpur and Delhi NCR on covered transporters. Transit is charged at cost."],
  ],
};
