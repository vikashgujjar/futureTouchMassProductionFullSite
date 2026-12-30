import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* PathLab Diagnostics: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("clinic-02");
export const to = sitePaths("clinic-02");

export const info: SiteInfo = {
  business: "PathLab Diagnostics",
  legalName: "PathLab Diagnostics",
  industry: "clinics",
  address: "Central lab, MIDC, Andheri East, Mumbai 400093",
  city: "Mumbai",
  phone: "1800 210 4455",
  email: "care@pathlab.in",
  hours: [["Home collection", "6 am – 11 am, every day"], ["Collection centres", "7 am – 8 pm"], ["Helpline", "7 am – 10 pm (toll-free)"]],
  updated: "1 December 2026",
  deposit: "Tests are paid when you book or at collection, by UPI, card or cash.",
};

export const links = [
  { label: "Tests & packages", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "blood-tests",
    name: "Blood tests",
    tag: "From ₹99",
    photo: p.s.lab,
    line: "Over 1,200 tests, from a CBC to vitamin D, with most reports the same day.",
    lead: "We run over 1,200 tests, from routine blood counts and sugar to thyroid, vitamins, hormones and infections. Book online or walk in to any collection centre; most routine reports are ready the same day and arrive on WhatsApp as a pathologist-signed PDF.",
    facts: [["From", "₹99 (fasting blood sugar)"], ["Tests", "1,200+"], ["Reports", "Most the same day"], ["Delivery", "WhatsApp and email"]],
    faq: [["Do I need a doctor's prescription?", "Not for most routine tests."], ["Can I get a printed report?", "Yes, from any collection centre."]],
  },
  {
    slug: "health-packages",
    name: "Health packages",
    tag: "From ₹999",
    photo: p.gallery[3],
    line: "Essential, Comprehensive and Heart Plus check-ups, collected at home.",
    lead: "Our packages bundle the tests most adults need into one collection. Essential covers 38 tests including blood count, sugar, cholesterol, liver and kidney. Comprehensive adds thyroid, HbA1c, vitamins and iron. Heart Plus adds cardiac risk markers and an ECG at home.",
    facts: [["Essential", "38 tests · ₹999"], ["Comprehensive", "72 tests · ₹1,999"], ["Heart Plus", "54 tests · ₹2,799"], ["Fasting", "10–12 hours"]],
    faq: [["Which package should I choose?", "Essential for a yearly check; Comprehensive if you haven't tested in a while; Heart Plus if heart disease runs in your family. Your doctor can advise."], ["Can I book for my parents?", "Yes, add each person in the booking."]],
  },
  {
    slug: "home-collection",
    name: "Home collection",
    tag: "Free above ₹999",
    photo: p.cta,
    line: "A trained phlebotomist at your door in a 30-minute slot from 6 am.",
    lead: "Choose a 30-minute slot between 6 and 11 am. A trained phlebotomist arrives with sealed, barcoded kits, draws the sample and sends it to the lab in a temperature-controlled box. Collection is free on orders above ₹999.",
    facts: [["Slots", "6 – 11 am, every day"], ["Charge", "Free above ₹999, else ₹150"], ["Kits", "Sealed and barcoded"], ["Transport", "2–8 °C, tracked"]],
    faq: [["Can you collect at my office?", "Yes, any address in Mumbai within our service area."], ["Can several family members test together?", "Yes, add everyone in one booking."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Preparing": [["How long should I fast?", "10 to 12 hours for glucose and lipid tests. Plain water is fine and helps the draw."], ["Should I take my thyroid tablet?", "Take it after the sample is drawn, unless your doctor says otherwise."], ["How do I collect a urine sample?", "A mid-stream, first-morning sample in the sterile container we give you."]],
  "Reports": [["When will I get my report?", "Most routine reports arrive the same day on WhatsApp and email."], ["Who checks my report?", "Every report is reviewed and signed by a pathologist."]],
  "Booking": [["Is home collection free?", "Yes on orders above ₹999; otherwise it's ₹150."]],
};
