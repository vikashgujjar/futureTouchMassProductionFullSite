import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* PestShield Pest Control: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("home-service-02");
export const to = sitePaths("home-service-02");

export const info: SiteInfo = {
  business: "PestShield Pest Control",
  legalName: "PestShield Pest Control",
  industry: "home-services",
  address: "2nd Avenue, Anna Nagar, Chennai 600040",
  city: "Chennai",
  phone: "+91 44 4211 0099",
  email: "help@pestshield.in",
  hours: [["Mon – Sat", "8 am – 8 pm"], ["Sunday", "9 am – 2 pm"], ["Inspections", "Same week"]],
  updated: "1 December 2026",
  deposit: "You pay after the treatment. Termite and annual plans are paid as set out in your written quote.",
};

export const links = [
  { label: "Treatments & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "cockroach-control",
    name: "Cockroach control",
    tag: "₹1,199",
    photo: p.about,
    line: "Odourless gel in hinges and behind appliances, with a follow-up at day 15.",
    lead: "Cockroach gel is placed in small spots in cabinet hinges, behind appliances and along entry points. Cockroaches eat it and carry it back, so the colony collapses. There's no need to empty your cupboards, and there's no smell. We return at day 15 to top up.",
    facts: [["Price", "₹1,199 (2BHK)"], ["Warranty", "90 days"], ["Follow-up", "Day 15"], ["Leave home?", "No"]],
    faq: [["How soon will I see results?", "Activity drops within 3 to 5 days."], ["Do I need to empty my kitchen?", "No, just clear the counters."]],
  },
  {
    slug: "ant-control",
    name: "Ant control",
    tag: "₹1,299",
    photo: p.gallery[5],
    line: "Colony-targeting gel so worker ants carry it back to the nest.",
    lead: "Spraying ants you can see only moves the colony. We place colony-targeting gel along their trails and entry points; worker ants carry it back and the nest collapses within 7 to 10 days.",
    facts: [["Price", "₹1,299 (2BHK)"], ["Warranty", "90 days"], ["Results", "7–10 days"], ["Leave home?", "No"]],
    faq: [["Why are there more ants the first day?", "They're feeding on the gel, which is what we want. Don't wipe the trails."], ["Is it safe around pets?", "Yes, the gel is placed in small spots out of reach."]],
  },
  {
    slug: "termite-control",
    name: "Termite control",
    tag: "From ₹6,500",
    photo: p.hero,
    line: "A drill-fill-seal chemical barrier along walls and woodwork, with a 5-year warranty.",
    lead: "Termites do their damage out of sight. We drill small holes along the base of walls and around woodwork, inject a chemical barrier and seal the holes. It's ideal before the monsoon or during a renovation, and it comes with a five-year warranty.",
    facts: [["Price", "From ₹6,500"], ["Warranty", "5 years"], ["Leave rooms", "2–4 hours"], ["Best time", "Before monsoon or during renovation"]],
    faq: [["Will the drilling damage my tiles?", "We drill along grout lines where possible and seal every hole."], ["How long does it take?", "Usually one day for an apartment."]],
  },
  {
    slug: "mosquito-control",
    name: "Mosquito & fly control",
    tag: "₹1,599",
    photo: p.gallery[3],
    line: "Larvicide in drains, residual spray on resting surfaces and UV traps for kitchens.",
    lead: "Mosquitoes breed in drains and standing water. We treat drains, ducts and water-holding spots with larvicide, spray resting surfaces such as balconies and under furniture, and can fit UV fly traps in kitchens.",
    facts: [["Price", "₹1,599"], ["Warranty", "30 days"], ["Leave rooms", "2 hours"], ["Kitchens", "UV traps on request"]],
    faq: [["Why is the warranty shorter?", "Mosquitoes fly in from outside, so we recommend repeat visits in the rainy season."], ["Is fogging included?", "No, we use targeted treatments instead."]],
  },
  {
    slug: "annual-plans",
    name: "Annual home plans",
    tag: "From ₹3,999 a year",
    photo: p.s.pest,
    line: "Four visits a year for general pests, with rodent and termite cover on Home Guard+.",
    lead: "Home Guard covers four general pest visits a year, with cockroach and ant gel and mosquito drain treatment. Home Guard+ adds rodent control, a yearly termite inspection and unlimited emergency callouts.",
    facts: [["Home Guard", "₹3,999 a year"], ["Home Guard+", "₹7,499 a year"], ["Visits", "Every 3 months"], ["Callouts", "Unlimited on Home Guard+"]],
    faq: [["Can I pay monthly?", "Plans are paid yearly; ask us about two instalments."], ["Do plans include termite treatment?", "Home Guard+ includes a yearly inspection; treatment is quoted separately."]],
  },
  {
    slug: "commercial",
    name: "Restaurants & offices",
    tag: "From ₹2,500 a month",
    photo: p.gallery[4],
    line: "Monthly visits, an audit logbook and fly-catcher units for kitchens.",
    lead: "Restaurants, cafés and offices need regular, recorded treatments. We visit monthly, keep a logbook for food-safety audits, fit and maintain fly-catcher units and respond quickly between visits.",
    facts: [["From", "₹2,500 a month"], ["Visits", "Monthly"], ["Records", "Logbook and service reports"], ["Timing", "Before opening or after closing"]],
    faq: [["Can you treat after closing time?", "Yes, most commercial visits are early morning or late night."], ["Do you treat housing societies?", "Yes, with monthly contracts for common areas."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Treatments": [["Do I need to leave the house?", "For cockroach gel and ant treatments, no. For general spray and termite drilling, leave the treated rooms for 2 to 4 hours."], ["How soon will I see results?", "Cockroach activity drops within 3 to 5 days. Termite treatment protects your home for up to five years."]],
  "Safety": [["Is it safe for children and pets?", "Yes. We use approved, low-odour chemicals and targeted placement. Keep them out of treated rooms for two hours."]],
  "Business": [["Do you treat societies and offices?", "Yes, with monthly contracts, logbooks and service reports for audits."]],
};
