import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Form Studio Architects: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("professional-02");
export const to = sitePaths("professional-02");

export const info: SiteInfo = {
  business: "Form Studio Architects",
  legalName: "Form Studio Architects",
  industry: "professional-services",
  address: "12 Law Garden Road, Ahmedabad 380006",
  city: "Ahmedabad",
  phone: "+91 79 4890 2210",
  email: "studio@formstudio.in",
  hours: [["Studio", "Mon – Fri, 10 am – 7 pm"], ["Saturday", "10 am – 2 pm"], ["Briefs", "Answered within a week"]],
  updated: "1 December 2026",
  deposit: "Design fees are agreed in the appointment letter and billed by stage: concept, design development, drawings and site.",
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
    slug: "residences",
    name: "Residences",
    tag: "Homes",
    photo: p.about,
    line: "Courtyard homes and villas shaped by light and climate.",
    lead: "Our houses are planned around the sun and the breeze: courtyards for light and air, deep verandas for shade and rooms that are generous rather than numerous. We design the architecture, interiors and landscape together.",
    facts: [["Scope", "Architecture, interiors, landscape"], ["Typical time", "12–24 months to completion"], ["Site visits", "Through construction"], ["Fees", "By stage"]],
    faq: [["Do you design apartments?", "We take on apartment interiors; new buildings are usually independent houses."], ["Can we use local contractors?", "Yes, we work with your contractor or recommend one."]],
  },
  {
    slug: "workplaces",
    name: "Workplaces",
    tag: "Offices & studios",
    photo: p.gallery[3],
    line: "Offices people want to come to.",
    lead: "We design workplaces and studios that are calm, well lit and comfortable: daylight at every desk, natural ventilation where possible and materials that age well.",
    facts: [["Scope", "New buildings and interiors"], ["Focus", "Daylight, air, acoustics"], ["Delivery", "Phased to keep you working"], ["Fees", "By stage"]],
    faq: [["Can you work in a leased space?", "Yes, with landlord approvals handled by us."], ["Do you supply furniture?", "We specify and can procure furniture."]],
  },
  {
    slug: "cultural-public",
    name: "Cultural & public",
    tag: "Libraries, pavilions",
    photo: p.gallery[4],
    line: "Libraries, pavilions and community buildings.",
    lead: "Public buildings should be generous, durable and easy to look after. We design libraries, pavilions and community buildings using local materials and passive climate strategies.",
    facts: [["Examples", "Stepwell Library, Brick Pavilion"], ["Clients", "Trusts, institutions, government"], ["Approach", "Local materials, passive design"], ["Fees", "As agreed"]],
    faq: [["Do you enter competitions?", "Selectively."], ["Can you work with public tender rules?", "Yes."]],
  },
  {
    slug: "interiors",
    name: "Interiors",
    tag: "Interiors only",
    photo: p.gallery[2],
    line: "Interiors for homes and workplaces, detailed to the last joint.",
    lead: "Led by Meera Joshi, our interiors team designs homes and workplaces with built-in joinery, lighting and furniture, detailed carefully and supervised on site.",
    facts: [["Led by", "Meera Joshi"], ["Scope", "Joinery, lighting, furniture"], ["Drawings", "Full working details"], ["Fees", "By stage"]],
    faq: [["Do you take interiors-only projects?", "Yes."], ["Can you reuse our furniture?", "Yes, we often design around pieces you love."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Working with us": [["How do your fees work?", "We agree fees in an appointment letter once we understand the brief, and bill by stage."], ["Do you visit the site?", "Always: every project starts with a week on site, and we supervise construction."]],
  "Projects": [["Where do you work?", "Across western India, from our studios in Ahmedabad and Mumbai."]],
  "Timelines": [["How long does a house take?", "Usually 12 to 24 months from first sketch to handover, depending on size and approvals."]],
};
