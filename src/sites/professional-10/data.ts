import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Insight HR Partners: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("professional-10");
export const to = sitePaths("professional-10");

export const info: SiteInfo = {
  business: "Insight HR Partners",
  legalName: "Insight HR Partners",
  industry: "professional-services",
  address: "Koramangala 5th Block, Bengaluru 560095",
  city: "Bengaluru",
  phone: "+91 80 4126 7700",
  email: "talk@insighthr.in",
  hours: [["Office", "Mon – Fri, 9:30 am – 6:30 pm"], ["Offices", "Bengaluru · Mumbai · Gurugram"], ["Replies", "Within one working day"]],
  updated: "1 December 2026",
  deposit: "Employers pay a success fee of 8.33% of first-year CTC on joining. Candidates never pay anything.",
};

export const links = [
  { label: "Services", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "leadership-hiring",
    name: "Leadership hiring",
    tag: "CXO, VP, director",
    photo: p.gallery[4],
    line: "CXO, VP and director searches with a 90-day replacement guarantee.",
    lead: "Confidential searches for CXO, VP and director roles. We meet your leadership team, map the market, approach candidates directly and support the offer and the first 90 days.",
    facts: [["Fee", "8.33% of first-year CTC"], ["Guarantee", "90-day free replacement"], ["Shortlist", "Usually within 3 weeks"], ["Led by", "Ritu Sharma"]],
    faq: [["Is the search confidential?", "Yes, we don't name you to candidates until you agree."], ["Do you charge a retainer?", "No, only a success fee on joining."]],
  },
  {
    slug: "specialist-hiring",
    name: "Specialist & volume hiring",
    tag: "Engineering, sales, plant",
    photo: p.gallery[3],
    line: "Engineering, sales and plant roles at scale, with assessment centres.",
    lead: "For mid-level specialists and larger hiring drives, we run sourcing, assessments and interviews at scale, including assessment centres for sales and plant roles.",
    facts: [["Fee", "8.33% of first-year CTC"], ["Shortlist", "Within 10 working days"], ["Includes", "Assessments and scheduling"], ["Led by", "Aditya Menon"]],
    faq: [["Can you hire 50 people in a quarter?", "Yes, with a dedicated team."], ["Do you offer volume pricing?", "Yes, for drives of 20 or more roles."]],
  },
  {
    slug: "hr-advisory",
    name: "HR advisory",
    tag: "Policies to pay",
    photo: p.gallery[0],
    line: "Policies, performance systems, compensation benchmarking and POSH.",
    lead: "We help growing companies put HR foundations in place: policies and handbooks, performance review systems, compensation benchmarking and POSH compliance and training.",
    facts: [["Fee", "Fixed, by project"], ["Work", "Policies, performance, pay"], ["POSH", "Policy and training"], ["Led by", "Pooja Iyer"]],
    faq: [["Can you act as our HR team?", "For small companies, yes, on a monthly retainer."], ["Do you run salary surveys?", "We benchmark using our placement data and published surveys."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Employers": [["How do you charge employers?", "A success fee of 8.33% of the first-year CTC on joining, with a 90-day free replacement guarantee."], ["How fast can you fill a role?", "We share a shortlist within 10 working days for most mid-level roles."]],
  "Candidates": [["Do candidates pay anything?", "Never. Our fees are paid by employers only."], ["Will you send my CV without asking?", "No. We put you forward only with your yes, and always tell you the company."]],
};
