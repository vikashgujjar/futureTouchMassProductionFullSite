import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* CarePoint Family Clinic: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("clinic-01");
export const to = sitePaths("clinic-01");

export const info: SiteInfo = {
  business: "CarePoint Family Clinic",
  legalName: "CarePoint Family Clinic",
  industry: "clinics",
  address: "27th Main, Sector 2, HSR Layout, Bengaluru 560102",
  city: "Bengaluru",
  phone: "+91 80 4110 2233",
  email: "frontdesk@carepointclinic.in",
  hours: [["Mon – Sat", "8 am – 9 pm"], ["Sunday", "9 am – 1 pm"], ["Lab collection", "7:30 – 11 am"]],
  updated: "1 December 2026",
  deposit: "Consultations are paid at the desk after your visit. Day procedures, where needed, are estimated in writing first.",
};

export const links = [
  { label: "Services & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "general-checkups",
    name: "General check-ups",
    tag: "₹500",
    photo: p.s.consult,
    line: "Fevers, coughs, BP, sugar and everyday health worries, with same-day slots.",
    lead: "Most visits to CarePoint are for everyday problems: a fever that won't settle, a cough, a BP or sugar check, a pain that needs looking at. Same-day slots open at 8 am and walk-ins are welcome all day. Every consultation is a full 15 minutes, never rushed.",
    facts: [["Fee", "₹500 (adults)"], ["Follow-up", "Free within 7 days"], ["Slots", "Same day, from 8 am"], ["Duration", "15 minutes"]],
    faq: [["Do I need an appointment?", "No, walk-ins are welcome, but booked patients are seen first."], ["Can I see the same doctor each time?", "Yes, choose your doctor when you book."]],
  },
  {
    slug: "child-health",
    name: "Child health",
    tag: "₹400",
    photo: p.s.pediatrics,
    line: "Growth checks, vaccinations and sick visits with our paediatrician.",
    lead: "Dr. Sneha Kulkarni sees children from newborns to teenagers: growth and development checks, sick visits and vaccinations. She keeps a sticker drawer for brave little patients, and we try to keep sick and well children apart in the waiting area.",
    facts: [["Fee", "₹400"], ["Doctor", "Dr. Sneha Kulkarni, MBBS, DCH"], ["Ages", "Newborn to 16"], ["Follow-up", "Free within 7 days"]],
    faq: [["Do you follow the vaccine schedule?", "Yes, and we send reminders before each dose."], ["Can I bring two children in one slot?", "Yes, tell us when you book so we allow more time."]],
  },
  {
    slug: "chronic-care",
    name: "Chronic care",
    tag: "Monthly reviews",
    photo: p.s.cardio,
    line: "Diabetes and blood pressure plans with monthly reviews and a Saturday clinic.",
    lead: "For diabetes, high blood pressure and thyroid conditions, we agree a plan with you and review it every month: medicines, test results, diet and exercise. Dr. Imran Sheikh runs a Saturday morning diabetes clinic with longer appointments for reviews.",
    facts: [["Reviews", "Monthly"], ["Diabetes clinic", "Saturday, 10 am – 1 pm"], ["Doctor", "Dr. Imran Sheikh, MBBS, DNB"], ["Tests", "In-house, reported the same evening"]],
    faq: [["Do I need to fast for my review?", "Only if a fasting sugar or lipid test is due. We'll tell you when you book."], ["Can you send reminders?", "Yes, by WhatsApp before each review."]],
  },
  {
    slug: "lab-tests",
    name: "In-house lab",
    tag: "Reports by evening",
    photo: p.s.lab,
    line: "Blood tests drawn at the clinic, with most reports on WhatsApp the same evening.",
    lead: "Our collection centre opens at 7:30 am. Most routine blood tests are drawn here and reported on WhatsApp the same evening, so your doctor can review them without a second trip. Fasting tests need 10 to 12 hours without food; plain water is fine.",
    facts: [["Collection", "7:30 – 11 am"], ["Reports", "Most by the same evening"], ["Delivery", "WhatsApp and email"], ["Fasting", "10–12 hours for sugar and lipids"]],
    faq: [["Do I need a prescription?", "Not for routine tests, but your doctor can advise which ones you need."], ["Is insurance accepted for tests?", "Yes, where your policy covers it."]],
  },
  {
    slug: "vaccinations",
    name: "Vaccinations",
    tag: "Children & adults",
    photo: p.gallery[0],
    line: "Childhood vaccines, flu shots, travel vaccines and adult boosters.",
    lead: "We give childhood vaccines on schedule, yearly flu shots, travel vaccines and adult boosters such as tetanus and hepatitis B. Your doctor checks your records first and records every dose so you have it for school, travel or work.",
    facts: [["Children", "As per the recommended schedule"], ["Adults", "Flu, tetanus, hepatitis B, HPV, travel"], ["Records", "Every dose recorded"], ["Reminders", "On WhatsApp"]],
    faq: [["Do I need to book?", "Yes, so we can keep the vaccine ready."], ["How early should I get travel vaccines?", "Ideally four to six weeks before you travel."]],
  },
  {
    slug: "home-visits",
    name: "Home visits",
    tag: "₹1,200",
    photo: p.cta,
    line: "For elderly and bedridden patients within 5 km, on weekday afternoons.",
    lead: "When getting to the clinic is hard, one of our doctors visits at home on weekday afternoons, within 5 km of the clinic. Call before 2 pm for a same-day visit. Blood samples can be collected during the visit.",
    facts: [["Fee", "₹1,200 a visit"], ["Area", "Within 5 km"], ["When", "Weekday afternoons"], ["Same day", "Call before 2 pm"]],
    faq: [["Can you take blood at home?", "Yes, during the visit."], ["Is this for emergencies?", "No. In an emergency, call 108."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Appointments": [["Do I need an appointment?", "Walk-ins are welcome, but booked patients are seen first. Online slots open 7 days ahead."], ["What does a consultation cost?", "₹500 for adults and ₹400 for children. Follow-ups within 7 days are free."]],
  "Insurance & tests": [["Do you accept health insurance?", "Yes, cashless OPD where your policy covers it. Bring your card and we'll check at the desk."], ["Can I get my blood test done here?", "Yes. Collection opens at 7:30 am and most reports arrive on WhatsApp the same evening."]],
  "Home visits": [["Do you visit at home?", "Yes, for elderly and bedridden patients within 5 km on weekday afternoons, ₹1,200 per visit."]],
};
