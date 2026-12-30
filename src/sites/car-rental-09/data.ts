import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* FleetLease Corporate: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("car-rental-09");
export const to = sitePaths("car-rental-09");

export const info: SiteInfo = {
  business: "FleetLease Corporate",
  legalName: "FleetLease Corporate Mobility Ltd.",
  industry: "car-rentals",
  address: "Bandra Kurla Complex, Mumbai 400051",
  city: "Mumbai",
  phone: "+91 22 4970 5500",
  email: "enterprise@fleetlease.in",
  hours: [["Office", "Mon – Fri, 9:30 am – 6:30 pm"], ["Breakdown desk", "24 × 7 for clients"], ["Fleets", "From 5 to 5,000 vehicles"]],
  updated: "1 December 2026",
  deposit: "Lease terms, any refundable security deposit and the monthly rental for each vehicle are set out in your signed lease agreement.",
};

export const links = [
  { label: "Solutions & pricing", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

/** Indicative monthly rental per vehicle, ex-GST: class, typical use, from. */
export const pricing: [string, string, string][] = [
  ["Pool hatchback", "Site pools and field sales", "₹21,900"],
  ["Executive sedan", "Managers and employee scheme", "₹32,500"],
  ["Electric sedan", "Employee scheme and ESG targets", "₹54,200"],
  ["Premium SUV", "Leadership and plant visits", "₹61,800"],
];

/** Service levels by plan: what, Essential, Business, Enterprise. */
export const sla: [string, string, string, string][] = [
  ["Breakdown response (metro)", "≤ 90 min", "≤ 60 min", "≤ 45 min"],
  ["Replacement vehicle", "≤ 24 hrs", "≤ 8 hrs", "≤ 4 hrs"],
  ["Scheduled service pickup", "—", "Yes", "Yes, at your office"],
  ["Dedicated account manager", "Shared", "Yes", "Yes + quarterly review"],
  ["Telematics dashboard", "Basic", "Full", "Full + API"],
];

export const onboarding: [string, string][] = [
  ["Week 1 · Fleet audit", "We review your current vehicles, costs and employee policy."],
  ["Week 2 · Proposal", "Car classes, lease terms and a fixed monthly cost per vehicle."],
  ["Weeks 3–5 · Delivery", "Vehicles registered, insured and delivered to each employee."],
  ["Ongoing · Account manager", "One contact, monthly reports and quarterly reviews."],
];

export const services: Service[] = [
  {
    slug: "leadership-cars",
    name: "Leadership cars",
    tag: "From ₹61,800 / month",
    photo: p.tall,
    line: "Premium sedans and SUVs for CXOs, with a chauffeur option.",
    lead: "Cars for your leadership team on a fixed monthly rental that covers the vehicle, insurance, maintenance, tyres and replacement cars. Add a trained chauffeur if you need one. Cars are replaced at the end of the term, so your leadership fleet never ages.",
    facts: [["From", "₹61,800 a month, ex-GST"], ["Includes", "Vehicle, insurance, maintenance, tyres, replacement car"], ["Chauffeur", "Optional"], ["End of term", "Return, extend, replace or buy at residual value"]],
    faq: [["Can the executive choose the car?", "Yes, from the classes and budget you approve."], ["Is the chauffeur our employee?", "No, chauffeurs are employed and managed by us."]],
  },
  {
    slug: "employee-car-scheme",
    name: "Employee car scheme",
    tag: "From ₹32,500 / month",
    photo: p.about,
    line: "Leases for employees through salary restructuring, with one invoice to the company.",
    lead: "An employee car scheme lets staff drive a new car on a lease paid through their salary structure, which can be tax-efficient for them under the perquisite rules. You set the allowed car classes and budget; employees choose from the approved list; we handle delivery, servicing and insurance. Your tax adviser can confirm the treatment for your company.",
    facts: [["From", "₹32,500 a month, ex-GST"], ["Employees choose", "From your approved list"], ["Delivery", "To each employee, weeks 3–5"], ["Billing", "One monthly invoice"]],
    faq: [["What if an employee leaves?", "The car can move to another employee, return to the pool, or follow the exit terms in your agreement."], ["Are electric cars included?", "Yes, from ₹54,200 a month."]],
  },
  {
    slug: "pool-site-fleets",
    name: "Pool & site fleets",
    tag: "From ₹21,900 / month",
    photo: p.s.suv,
    line: "Hatchbacks, SUVs and pickups for plants, project sites and field sales.",
    lead: "For plants, project sites and field teams we supply hatchbacks, SUVs and pickups on fixed monthly rentals, with breakdown response written into the contract and replacement vehicles when one is off the road. Telematics show where every vehicle is and how it is being driven.",
    facts: [["From", "₹21,900 a month, ex-GST"], ["Vehicles", "Hatchbacks, SUVs, pickups"], ["Breakdown", "From ≤ 45 min in metros, by plan"], ["Telematics", "Location, fuel and driver scores"]],
    faq: [["Do you cover remote sites?", "Yes. Response times outside metros are agreed in the proposal."], ["Can we change the fleet mid-term?", "Yes, vehicles can be added at any time on the same terms."]],
  },
  {
    slug: "fleet-management",
    name: "Fleet management",
    tag: "Included",
    photo: p.s.interior,
    line: "Telematics, doorstep servicing and audit-ready invoices, included in every lease.",
    lead: "Every lease includes the management behind it: live telematics, servicing picked up from your office car park, GST-compliant invoices and the data you need for ESG reporting. If we miss a service level, the penalty is credited to your next invoice automatically.",
    facts: [["Telematics", "Live location, fuel and driver-score data"], ["Servicing", "Pickup and drop from your office"], ["Invoices", "GST-compliant, one a month"], ["Penalties", "Credited automatically if an SLA is missed"]],
    faq: [["Can we connect the telematics to our systems?", "Yes, on the Enterprise plan, through an API."], ["How often do we get reports?", "Monthly, with a quarterly review on Enterprise."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Commercials": [
    ["Is leasing GST-efficient?", "Lease rentals for business use are typically eligible for input tax credit. Your tax adviser can confirm for your company."],
    ["What's the minimum fleet size?", "Five vehicles. Fleets of 50 or more get a dedicated account manager and volume pricing."],
    ["Are the prices on the website final?", "No, they're indicative. Your proposal reflects credit terms, lease length, kilometres and exact specifications."],
  ],
  "Contract": [
    ["What happens at the end of the term?", "Return, extend or replace with a new model. You can also buy the vehicle at a pre-agreed residual value."],
    ["What if you miss a service level?", "The penalty is credited to your next invoice automatically."],
  ],
  "Employees": [
    ["Can employees choose their car?", "Yes. You set the allowed classes and budget, and employees pick from the approved list."],
  ],
};
