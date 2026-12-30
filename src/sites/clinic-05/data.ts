import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Little Sprouts Pediatrics: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("clinic-05");
export const to = sitePaths("clinic-05");

export const info: SiteInfo = {
  business: "Little Sprouts Pediatrics",
  legalName: "Little Sprouts Pediatrics",
  industry: "clinics",
  address: "Lane 6, Koregaon Park, Pune 411001",
  city: "Pune",
  phone: "+91 20 2615 4455",
  email: "hello@littlesprouts.in",
  hours: [["Mon – Sat", "9 am – 8 pm"], ["Sunday", "10 am – 1 pm"], ["Doctor-on-call", "Till midnight, every day"]],
  updated: "1 December 2026",
  deposit: "Consultations and vaccines are paid at the clinic after the visit.",
};

export const links = [
  { label: "Care & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "newborn-care",
    name: "Newborn care",
    tag: "From ₹800",
    photo: p.gallery[0],
    line: "Weight checks, jaundice, feeding support and home visits in the first two weeks.",
    lead: "The first weeks raise a hundred questions. Dr. Karan Bhatia, our neonatologist, checks weight, feeding, jaundice and the cord, and talks through sleep and crying. For babies in their first two weeks we can visit at home within 8 km.",
    facts: [["Clinic visit", "₹800"], ["Home visit", "₹1,500, first two weeks, within 8 km"], ["Doctor", "Dr. Karan Bhatia, neonatologist"], ["Feeding room", "Private, at the clinic"]],
    faq: [["When should my baby's first visit be?", "Within the first week after leaving hospital."], ["Can you help with breastfeeding?", "Yes, our doctors and nurse can guide you."]],
  },
  {
    slug: "vaccinations",
    name: "Vaccinations",
    tag: "₹300 + vaccine",
    photo: p.gallery[1],
    line: "Vaccines on schedule, numbing patches on request and reminders before every dose.",
    lead: "We follow the Indian Academy of Pediatrics schedule alongside the national programme, keep your child's record up to date and send a WhatsApp reminder a week before each dose. Numbing patches are available, and every brave arm earns a sticker.",
    facts: [["Visit", "₹300"], ["Vaccines", "Charged at MRP"], ["Reminders", "A week before each dose"], ["Numbing patches", "On request"]],
    faq: [["Can my child be vaccinated with a cold?", "Usually yes with a mild cold; the doctor will check first."], ["What about fever after vaccines?", "Mild fever is common; we'll tell you what to give and when to call."]],
  },
  {
    slug: "growth-development",
    name: "Growth & development",
    tag: "₹800",
    photo: p.gallery[5],
    line: "Milestone checks, speech and nutrition guidance from 0 to 16 years.",
    lead: "Regular checks track height, weight and milestones such as sitting, walking and talking. Dr. Shaan Rao helps with picky eating, weight worries and nutrition, and we refer early if speech or development needs more support.",
    facts: [["Check", "₹800"], ["Ages", "0–16 years"], ["Includes", "Growth chart, milestones, nutrition"], ["Doctor", "Dr. Shaan Rao"]],
    faq: [["How often should my child be checked?", "At each vaccine visit in the first two years, then yearly."], ["My child is a fussy eater. Can you help?", "Yes, that's one of the most common reasons parents see Dr. Rao."]],
  },
  {
    slug: "sick-visits",
    name: "Sick visits",
    tag: "₹600",
    photo: p.gallery[2],
    line: "Same-day appointments for fevers, coughs, tummy bugs and rashes.",
    lead: "When your child is unwell, call us in the morning and we'll fit you in that day. Sick children wait in a separate area so healthy babies stay healthy. Follow-ups for the same illness within five days are free.",
    facts: [["Fee", "₹600"], ["Slots", "Same day"], ["Follow-up", "Free within 5 days"], ["Doctor-on-call", "Till midnight"]],
    faq: [["What if my child gets sick at night?", "Call our doctor-on-call line until midnight. In an emergency, call 108."], ["Should I give medicine before coming?", "You can give paracetamol for fever at the right dose; tell the doctor when you arrive."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Visits": [["Do you keep same-day slots?", "Yes, every day, for sick children."], ["Do you have separate waiting areas?", "Yes, for sick and well children."]],
  "Vaccines": [["Do you follow the national vaccine schedule?", "Yes, along with the Indian Academy of Pediatrics recommendations. We send reminders a week before each dose."]],
  "At night": [["What if my child gets sick at night?", "Call our doctor-on-call line, open until midnight. In an emergency, call 108 or go to the nearest hospital."], ["Can we book a newborn home visit?", "Yes, for babies in their first two weeks, within 8 km of the clinic."]],
};
