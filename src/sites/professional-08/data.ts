import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Pixel & Pine: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("professional-08");
export const to = sitePaths("professional-08");

export const info: SiteInfo = {
  business: "Pixel & Pine",
  legalName: "Pixel & Pine Design Studio",
  industry: "professional-services",
  address: "12th Main, Indiranagar, Bengaluru 560038",
  city: "Bengaluru",
  phone: "+91 80 4718 2290",
  email: "hello@pixelandpine.studio",
  hours: [["Studio", "Mon – Fri, 10 am – 7 pm"], ["Replies", "Within 2 working days"], ["Booking", "Projects for next quarter"]],
  updated: "1 December 2026",
  deposit: "Projects are billed in three parts: 40% at kickoff, 40% at design sign-off and 20% at launch. GST extra.",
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
    slug: "brand-identity",
    name: "Brand identity",
    tag: "from ₹6 lakh",
    photo: p.gallery[0],
    line: "Strategy, naming, identity systems and guidelines.",
    lead: "We start with strategy workshops, then design a complete identity: name if you need one, logo, type, colour, packaging and guidelines your team can use without us.",
    facts: [["From", "₹6 lakh"], ["Typical time", "6–8 weeks"], ["Includes", "Logo, type, colour, guidelines"], ["Optional", "Naming and packaging"]],
    faq: [["Do you do naming?", "Yes, as part of identity work."], ["Can you refresh an existing brand?", "Yes, often for less than a full identity."]],
  },
  {
    slug: "websites",
    name: "Websites",
    tag: "from ₹12 lakh",
    photo: p.gallery[4],
    line: "Websites, Shopify stores, product UI and design systems.",
    lead: "We design and build websites and online stores in weekly sprints, with content, testing and a design system you can grow. Most sites take 8 to 12 weeks from kickoff to launch.",
    facts: [["From", "₹12 lakh"], ["Typical time", "8–12 weeks"], ["Platforms", "Custom or Shopify"], ["Includes", "Design system and handover"]],
    faq: [["Do you write the copy?", "We can, or work with your writer."], ["Do you host the site?", "We set up hosting in your name."]],
  },
  {
    slug: "campaigns",
    name: "Campaigns",
    tag: "On brief",
    photo: p.gallery[5],
    line: "Concepts, art direction, social and outdoor.",
    lead: "From a single idea to a full launch: campaign concepts, art direction for shoots, social content and outdoor, designed to work together.",
    facts: [["Price", "On brief"], ["Includes", "Concept, art direction, rollout"], ["Channels", "Social, print, outdoor"], ["Partners", "Photographers and media agencies"]],
    faq: [["Do you buy media?", "No, we work with your media agency."], ["Can you shoot the campaign?", "We art-direct; photographers are hired per project."]],
  },
  {
    slug: "motion",
    name: "Motion",
    tag: "On brief",
    photo: p.gallery[3],
    line: "Logo animation, explainers and social video.",
    lead: "Logo animations, short explainers and social video that move your brand: storyboards, illustration and animation, delivered in every format you need.",
    facts: [["Price", "On brief"], ["Work", "Logo animation, explainers, social"], ["Includes", "Storyboard and sound"], ["Formats", "All social sizes"]],
    faq: [["How long is a typical explainer?", "60 to 90 seconds."], ["Do you do 3D?", "Selectively, with partners."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Budgets": [["What's your minimum budget?", "Projects start at ₹6 lakh for a brand identity and ₹12 lakh for a website. Retainers start at ₹2.5 lakh a month."], ["Do you work with startups?", "Yes. We keep two slots each quarter for early-stage founders, with flexible payment terms."]],
  "Timelines": [["How long does a website take?", "Usually 8 to 12 weeks from kickoff to launch, depending on content and integrations."]],
  "Process": [["Will we see work in progress?", "Every week. We design and build in sprints with a weekly demo, so there's no big reveal."]],
};
