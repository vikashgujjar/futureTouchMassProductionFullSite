import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Apex IIT-JEE Academy: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("academy-01");
export const to = sitePaths("academy-01");

export const info: SiteInfo = {
  business: "Apex IIT-JEE Academy",
  legalName: "Apex IIT-JEE Academy",
  industry: "coaching-academies",
  address: "Indra Vihar, Kota 324005",
  city: "Kota",
  phone: "+91 744 240 7700",
  email: "admissions@apexjee.in",
  hours: [["Office", "Mon – Sat, 8 am – 8 pm"], ["Doubt desk", "Daily till 10 pm"], ["Sunday", "Weekly tests, 9 am – 12 pm"]],
  updated: "1 December 2026",
  deposit: "Fees are paid in two instalments a year. Fees are refunded pro rata within the first 30 days, no questions asked.",
};

export const links = [
  { label: "Courses & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "two-year-classroom",
    name: "2-year classroom",
    tag: "₹1,85,000 / year",
    photo: p.about,
    line: "For students entering class 11: JEE Main and Advanced over two years.",
    lead: "Our main programme covers the full JEE Main and Advanced syllabus over classes 11 and 12, alongside school, with daily classes, weekly tests and regular revision.",
    facts: [["Fee", "₹1,85,000 a year"], ["For", "Students entering class 11"], ["Batch size", "Up to 40"], ["Tests", "Every Sunday"]],
    faq: [["Can my child manage school too?", "Yes, timings are planned around school."], ["Is there a scholarship?", "Up to 90% through the scholarship test."]],
  },
  {
    slug: "one-year-intensive",
    name: "1-year intensive",
    tag: "₹1,95,000",
    photo: p.s.study,
    line: "For students entering class 12.",
    lead: "A faster programme for students joining in class 12: the full syllabus in one year, extra weekend classes and more frequent tests.",
    facts: [["Fee", "₹1,95,000"], ["For", "Students entering class 12"], ["Includes", "Extra weekend classes"], ["Tests", "Every Sunday"]],
    faq: [["Is one year enough?", "For students strong in class 11 topics, yes; we'll advise after the scholarship test."]],
  },
  {
    slug: "dropper-batch",
    name: "Dropper batch",
    tag: "₹1,75,000",
    photo: p.hero,
    line: "Full-day programme for repeaters, with daily tests.",
    lead: "For students taking a year to prepare again: a full-day schedule with daily tests, one-to-one mentoring and a revision plan built around your previous attempt.",
    facts: [["Fee", "₹1,75,000"], ["Schedule", "Full day, Mon – Sat"], ["Tests", "Daily"], ["Mentoring", "One-to-one"]],
    faq: [["Do you review my last attempt?", "Yes, your mentor builds the plan around it."]],
  },
  {
    slug: "foundation",
    name: "Foundation (classes 8–10)",
    tag: "₹68,000 / year",
    photo: p.gallery[4],
    line: "Olympiad preparation with JEE basics.",
    lead: "For students in classes 8 to 10: strong basics in maths and science, Olympiad preparation and an early start on JEE thinking, after school.",
    facts: [["Fee", "₹68,000 a year"], ["For", "Classes 8 to 10"], ["Timing", "After school"], ["Includes", "Olympiad preparation"]],
    faq: [["Is it too early for JEE?", "Foundation builds basics, not pressure."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Batches": [["How big are the batches?", "A maximum of 40 students per batch, grouped by entrance-test score so the pace suits everyone."]],
  "Parents": [["How will I track my child's progress?", "Test scores, attendance and rank trends appear in the parent app after every weekly test, plus a monthly meeting with the mentor."]],
  "Fees": [["Is there a refund if we leave?", "Fees are refunded pro rata within the first 30 days, no questions asked."], ["How does the scholarship work?", "Your score in the Apex Scholarship Admission Test decides a scholarship of up to 90% on tuition fees."]],
};
