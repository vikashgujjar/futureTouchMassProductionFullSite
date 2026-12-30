import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Keystone Realty Advisors: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("professional-09");
export const to = sitePaths("professional-09");

export const info: SiteInfo = {
  business: "Keystone Realty Advisors",
  legalName: "Keystone Realty Advisors LLP",
  industry: "professional-services",
  address: "Keystone House, Nepean Sea Road, Mumbai 400006",
  city: "Mumbai",
  phone: "+91 22 6655 4400",
  email: "private@keystone.in",
  hours: [["Office", "Mon – Sat, 10 am – 7 pm"], ["Viewings", "By appointment only"], ["Enquiries", "A partner replies within one business day"]],
  updated: "1 December 2026",
  deposit: "Advisory fees are agreed in writing before we start and are never split with the other side.",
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
    slug: "buyer-representation",
    name: "Buyer representation",
    tag: "For buyers",
    photo: p.gallery[0],
    line: "Off-market search, due diligence and negotiation on your behalf.",
    lead: "We search listed and off-market homes for you, shortlist only what fits, accompany every viewing and negotiate on your behalf, working with your lawyers on title and documents.",
    facts: [["Markets", "Mumbai, Alibaug, Lonavala, Goa"], ["Includes", "Search, viewings, negotiation"], ["Fees", "Agreed in writing"], ["Acts for", "You only"]],
    faq: [["Do you show homes from other agents?", "Yes, if they're right for you."], ["Can you help with financing?", "We introduce you to banks; we don't arrange loans."]],
  },
  {
    slug: "discreet-sales",
    name: "Discreet sales",
    tag: "For sellers",
    photo: p.gallery[2],
    line: "Private marketing to a vetted circle of qualified buyers.",
    lead: "For sellers who prefer privacy, we market your home without public listings: a private brochure, introductions to qualified buyers we know, and accompanied viewings by appointment.",
    facts: [["Marketing", "Private, by introduction"], ["Viewings", "Accompanied, by appointment"], ["Fees", "Agreed in writing"], ["Acts for", "You only"]],
    faq: [["Will my home appear on property portals?", "Not unless you want it to."], ["How are buyers vetted?", "We meet them first and confirm their means before any viewing."]],
  },
  {
    slug: "portfolio-advisory",
    name: "Portfolio advisory",
    tag: "Family offices & NRIs",
    photo: p.gallery[5],
    line: "Yield analysis and exits for family offices and NRIs.",
    lead: "For families and NRIs holding several properties, we review rental yields, maintenance and market value, and plan sales or purchases, led by our NRI desk.",
    facts: [["Led by", "Imran Kazi"], ["Clients", "Family offices and NRIs"], ["Includes", "Yield review and exit plans"], ["Fees", "Agreed in writing"]],
    faq: [["Can you manage our properties?", "We advise; property management is through partners."], ["Do you work with clients abroad?", "Yes, through our NRI desk."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Fees": [["How do you charge?", "Fees are agreed in writing before we start, and are never split with the other party."]],
  "Viewings": [["Can I visit a home without an appointment?", "No. Viewings are by appointment only and accompanied by a partner."]],
  "Privacy": [["Will my enquiry be kept confidential?", "Yes. Every enquiry is handled by a partner, and we never share your details without your permission."]],
};
