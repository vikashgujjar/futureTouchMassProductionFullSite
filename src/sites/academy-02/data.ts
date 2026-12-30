import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* CodeCraft Bootcamp: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("academy-02");
export const to = sitePaths("academy-02");

export const info: SiteInfo = {
  business: "CodeCraft Bootcamp",
  legalName: "CodeCraft Bootcamp",
  industry: "coaching-academies",
  address: "27th Main, HSR Layout, Bengaluru 560102",
  city: "Bengaluru",
  phone: "+91 80 4936 1180",
  email: "hello@codecraft.dev",
  hours: [["Day cohort", "Mon – Fri, 10 am – 6 pm"], ["Evening cohort", "Mon – Fri, 7 – 10 pm"], ["Admissions", "Replies within 1 working day"]],
  updated: "1 December 2026",
  deposit: "You can pay upfront, in instalments or through an income share agreement. The full fee and terms are shared after your logic test.",
};

export const links = [
  { label: "Programmes", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "full-time",
    name: "Full-time day cohort",
    tag: "16 weeks",
    photo: p.gallery[2],
    line: "Monday to Friday, 10 to 6, in Bengaluru or live online.",
    lead: "Sixteen weeks, Monday to Friday, 10 am to 6 pm. You'll go from web foundations to a deployed client project, pair programming every day with mentors on hand.",
    facts: [["Length", "16 weeks"], ["Hours", "Mon – Fri, 10 am – 6 pm"], ["Where", "HSR Layout or live online"], ["Next start", "6 July"]],
    faq: [["Can I work alongside it?", "Not really; plan for 40 hours a week. Choose the evening cohort if you need to keep working."]],
  },
  {
    slug: "part-time",
    name: "Part-time evening cohort",
    tag: "24 weeks",
    photo: p.gallery[4],
    line: "Weekday evenings for 24 weeks, for people who are working.",
    lead: "The same curriculum and client project, spread over 24 weeks of weekday evenings, so you can keep your job while you learn.",
    facts: [["Length", "24 weeks"], ["Hours", "Mon – Fri, 7 – 10 pm"], ["Where", "Live online"], ["Includes", "Weekend project sessions"]],
    faq: [["Is it the same content as full-time?", "Yes, including the client project and career support."]],
  },
  {
    slug: "prep-course",
    name: "Free prep course",
    tag: "Free · 2 weeks",
    photo: p.s.coding,
    line: "Two weeks of basics before day one.",
    lead: "Everyone admitted does a free two-week prep course online, covering the basics of HTML, CSS and JavaScript, so the whole cohort starts on the same page.",
    facts: [["Fee", "Free"], ["Length", "2 weeks"], ["Format", "Online, self-paced with check-ins"], ["For", "Admitted students"]],
    faq: [["Is it compulsory?", "Yes, it sets everyone up for day one."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Admissions": [["Do I need to know how to code?", "No. You'll do a free two-week prep course before day one so everyone starts with the basics."]],
  "Schedule": [["Is it full-time?", "The day cohort runs Monday to Friday, 10 to 6, for 16 weeks. The evening cohort runs part-time for 24 weeks."]],
  "Careers": [["What if I don't get a job?", "Career support continues until you're hired, with mock interviews, portfolio reviews and referrals."]],
  "Fees": [["How do I pay?", "Upfront, in instalments or through an income share agreement. We share the full fee and terms after your logic test."]],
};
