import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Northstar Consulting: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("professional-04");
export const to = sitePaths("professional-04");

export const info: SiteInfo = {
  business: "Northstar Consulting",
  legalName: "Northstar Consulting",
  industry: "professional-services",
  address: "Lower Parel, Mumbai 400013",
  city: "Mumbai",
  phone: "+91 22 6900 4200",
  email: "partners@northstarconsulting.in",
  hours: [["Office", "Mon – Fri, 9 am – 7 pm"], ["Offices", "Mumbai · Bengaluru · Gurugram · Singapore"], ["Enquiries", "Answered within 2 business days"]],
  updated: "1 December 2026",
  deposit: "Engagements are billed monthly. Part of the fee is tied to the outcomes we agree in the proposal.",
};

export const links = [
  { label: "Capabilities", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "growth-strategy",
    name: "Growth strategy",
    tag: "Where to play",
    photo: p.gallery[0],
    line: "Market entry, portfolio choices and acquisition screening.",
    lead: "We help leadership teams decide where to grow and how: which markets, segments and products to back, what to stop, and which acquisitions are worth pursuing, built on customer research and hard numbers.",
    facts: [["Work", "Market entry, portfolio, M&A screening"], ["Typical length", "8–12 weeks"], ["Team", "3–5, partner-led"], ["Output", "Choices your board can act on"]],
    faq: [["Do you do commercial due diligence?", "Yes, for acquirers and investors."], ["Can you help enter South-East Asia?", "Yes, with our Singapore team."]],
  },
  {
    slug: "operations-excellence",
    name: "Operations excellence",
    tag: "Lean & procurement",
    photo: p.s.consulting,
    line: "Lean, procurement and supply-chain redesign.",
    lead: "We work on the shop floor and in procurement to remove waste, reduce costs and improve service: lean programmes, supplier negotiations, network redesign and working-capital release.",
    facts: [["Work", "Lean, procurement, supply chain"], ["Typical length", "12 weeks plus sustain"], ["Fees", "Partly tied to savings"], ["Led by", "Vikram Sethi"]],
    faq: [["Do you work on site?", "Yes, our teams sit in your plants and offices."], ["How are savings measured?", "Against a baseline agreed with your finance team."]],
  },
  {
    slug: "organisation-people",
    name: "Organisation & people",
    tag: "Operating models",
    photo: p.gallery[4],
    line: "Operating models, spans and layers, and leadership.",
    lead: "We redesign how companies are organised so decisions are faster and accountability is clear: operating models, spans and layers, roles and the leadership processes that hold it together.",
    facts: [["Work", "Operating model, roles, governance"], ["Typical length", "8–10 weeks"], ["Includes", "Change and communication plans"], ["Team", "3–4, partner-led"]],
    faq: [["Is this about cutting jobs?", "Not by default; the aim is clearer roles and faster decisions."], ["Do you help with leadership hiring?", "We define roles; we don't run searches."]],
  },
  {
    slug: "digital-analytics",
    name: "Digital & analytics",
    tag: "Pricing to forecasting",
    photo: p.gallery[5],
    line: "Pricing engines, demand forecasting and dashboards.",
    lead: "We build practical analytics that your teams will use: pricing tools, demand forecasts and management dashboards, designed with the people who make the decisions and handed over with training.",
    facts: [["Work", "Pricing, forecasting, dashboards"], ["Approach", "Built with your teams"], ["Handover", "Code, documentation and training"], ["Typical length", "10–14 weeks"]],
    faq: [["Do you need our data?", "Yes, under an NDA and your security rules."], ["Will we own the tools?", "Yes."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Fees": [["How do you charge?", "A monthly fee for the engagement, with part of it tied to the outcomes we agree in the proposal."]],
  "Teams": [["Who will we work with?", "A senior-led team of three to six, with a partner on site every week."], ["How long is a typical engagement?", "About 12 weeks, followed by quarterly check-ins until targets are met."]],
  "Getting started": [["What happens in the first conversation?", "A 45-minute discussion of your biggest problem with a partner. No pitch deck."]],
};
