import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Elevate IELTS & Careers: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("academy-10");
export const to = sitePaths("academy-10");

export const info: SiteInfo = {
  business: "Elevate IELTS & Careers",
  legalName: "Elevate IELTS & Careers",
  industry: "coaching-academies",
  address: "SCO 42, Sector 17, Chandigarh 160017",
  city: "Chandigarh",
  phone: "+91 172 470 5520",
  email: "counsel@elevateielts.in",
  hours: [["Mon – Sat", "7 am – 9 pm"], ["Sunday", "10 am – 2 pm"], ["Counselling", "Free, 30 minutes"]],
  updated: "1 December 2026",
  deposit: "Course fees are paid at enrolment. The IELTS exam fee is paid separately to the test provider.",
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
    slug: "ielts-coaching",
    name: "IELTS coaching",
    tag: "From ₹14,500",
    photo: p.s.study,
    line: "Six-week batches with 12 full mock tests.",
    lead: "Six-week IELTS batches, weekday mornings, evenings or weekends, covering listening, reading, writing and speaking, with 12 full mock tests and band-score feedback on each.",
    facts: [["Fee", "From ₹14,500"], ["Length", "6 weeks"], ["Mocks", "12 full tests"], ["Formats", "Academic and General Training"]],
    faq: [["Is the exam fee included?", "No, it's paid separately to the test provider."]],
  },
  {
    slug: "university-admissions",
    name: "University admissions",
    tag: "UK · Canada · Australia · Ireland",
    photo: p.gallery[3],
    line: "Shortlists, applications and SOP reviews.",
    lead: "We shortlist courses and universities that fit your profile and budget, review your statement of purpose and manage your applications through to offers.",
    facts: [["Countries", "UK, Canada, Australia, Ireland"], ["Includes", "Shortlist, SOP review, applications"], ["Counsellor", "Rohan Kapoor"], ["First session", "Free"]],
    faq: [["Do you charge for applications?", "Your counsellor explains any fees in the free session."]],
  },
  {
    slug: "visa-guidance",
    name: "Visa guidance",
    tag: "Documents & interviews",
    photo: p.gallery[4],
    line: "Financial documents, visa files and mock interviews.",
    lead: "We help you prepare financial documents, check your visa file page by page and run mock visa interviews, then brief you before departure.",
    facts: [["Includes", "Document checks and mock interviews"], ["Pre-departure", "Briefing and housing help"], ["Rules", "Updated for each country"], ["First session", "Free"]],
    faq: [["Can you guarantee a visa?", "No one can; we make sure your file is complete and accurate."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "IELTS": [["Academic or General Training?", "Academic for university admissions; General Training for work visas and most permanent-residence applications. We'll confirm in your counselling session."], ["How long is an IELTS score valid?", "Two years from the test date for most universities and immigration authorities."]],
  "Study abroad": [["Do you help with university applications?", "Yes. Our counsellors shortlist universities, review your SOP and guide you through visa documentation."]],
  "Fees": [["Is the counselling free?", "Yes, the first 30-minute session is free and comes with no obligation."]],
};
