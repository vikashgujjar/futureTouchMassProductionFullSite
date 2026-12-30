import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Heartline Cardiology: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("clinic-04");
export const to = sitePaths("clinic-04");

export const info: SiteInfo = {
  business: "Heartline Cardiology",
  legalName: "Heartline Cardiology",
  industry: "clinics",
  address: "Heartline Centre, Greams Road, Chennai 600006",
  city: "Chennai",
  phone: "+91 44 2829 0000",
  email: "care@heartlinecardiology.in",
  hours: [["OPD", "Mon, Wed, Fri · 10 am – 2 pm"], ["Cardiac line", "24 hours"], ["Diagnostics", "Mon – Sat, 8 am – 6 pm"]],
  updated: "1 December 2026",
  deposit: "Procedures are confirmed after a written estimate; an advance shown in the estimate is adjusted against the final bill.",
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
    slug: "consultation",
    name: "Consultation",
    tag: "₹1,500",
    photo: p.s.consult,
    line: "An unhurried consultation with Dr. Iyer, with tests on site if needed.",
    lead: "A first consultation covers your symptoms, history, risk factors and any previous tests, with an ECG on the day if needed. You leave with a clear explanation and a plan: more tests, medicines, lifestyle changes or, occasionally, a procedure.",
    facts: [["Fee", "₹1,500"], ["OPD", "Mon, Wed, Fri · 10 am – 2 pm"], ["Referral", "Not needed"], ["Bring", "Previous reports and medicines list"]],
    faq: [["Do I need a referral?", "No, though a note from your physician helps."], ["How long is the consultation?", "Usually 20 to 30 minutes."]],
  },
  {
    slug: "second-opinion",
    name: "Second opinions",
    tag: "₹2,500",
    photo: p.gallery[5],
    line: "Your angiogram and reports reviewed personally before a recommended procedure.",
    lead: "If you've been told you need a stent, bypass or valve procedure, send us your angiogram CD and reports. Dr. Iyer reviews the file personally before you meet, and the consultation focuses on whether the recommended treatment is right for you.",
    facts: [["Fee", "₹2,500"], ["Reviewed by", "Dr. Iyer personally"], ["Send", "Angiogram CD, reports, discharge summaries"], ["Call-back", "Within one working day"]],
    faq: [["Can I send reports online?", "Yes, by email; bring the CD to the consultation."], ["Will you tell my current doctor?", "Only if you ask us to, with a written summary."]],
  },
  {
    slug: "coronary-angioplasty",
    name: "Coronary angioplasty",
    tag: "Quoted after consultation",
    photo: p.gallery[0],
    line: "Radial-access stenting, with most patients home within 24 hours.",
    lead: "Angioplasty opens a narrowed heart artery with a balloon and a stent, usually through the wrist. Most patients go home within 24 hours. We give you a written estimate by room category before any planned procedure.",
    facts: [["Access", "Usually through the wrist"], ["Stay", "Most patients home in 24 hours"], ["Estimate", "Written, before the procedure"], ["Insurance", "Cashless where your policy covers it"]],
    faq: [["Is angioplasty always needed?", "No. Many patients do well on medicines; we'll explain the options."], ["When can I go back to work?", "Often within a week for desk work."]],
  },
  {
    slug: "cardiac-diagnostics",
    name: "Cardiac diagnostics",
    tag: "From ₹400",
    photo: p.s.cardio,
    line: "ECG, 2D echo, treadmill test, Holter and CT coronary angiography on site.",
    lead: "Most heart tests are done on site, often on the day of your consultation: ECG, 2D echo, treadmill test and 24-hour Holter monitoring, with CT coronary angiography by appointment.",
    facts: [["ECG", "₹400"], ["2D echo", "₹2,800"], ["Treadmill test", "₹2,200"], ["24-hour Holter", "₹3,500"]],
    faq: [["Do I need to fast for an echo?", "No."], ["What should I wear for a treadmill test?", "Comfortable clothes and walking shoes."]],
  },
  {
    slug: "valve-interventions",
    name: "Valve interventions",
    tag: "Quoted after consultation",
    photo: p.gallery[4],
    line: "Catheter valve procedures for patients unsuitable for open surgery.",
    lead: "For some patients with a narrowed heart valve, a valve can be replaced or opened through a catheter instead of open-heart surgery. We assess each patient carefully and decide together with our cardiac surgeons.",
    facts: [["Approach", "Through a catheter"], ["Suitable for", "Selected patients after assessment"], ["Decision", "Joint, with cardiac surgeons"], ["Estimate", "Written, before the procedure"]],
    faq: [["Am I suitable?", "It depends on the valve, your age and your other health; an echo and CT help decide."], ["How long is the hospital stay?", "Usually a few days."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Before your consultation": [["What should I bring?", "Previous ECGs, echo and angiography reports, a list of current medicines and any discharge summaries."], ["Do I need a referral?", "No. You can book directly."]],
  "Second opinions": [["Can I get a second opinion on a surgery recommendation?", "Yes. Share your reports in advance and the consultation will focus on reviewing the recommended treatment."]],
  "Emergencies": [["What if I have chest pain?", "Call 108 immediately or go to the nearest emergency department. Don't wait for an appointment."]],
};
