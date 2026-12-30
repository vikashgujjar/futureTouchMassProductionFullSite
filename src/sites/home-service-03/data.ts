import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* CoolAir HVAC: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("home-service-03");
export const to = sitePaths("home-service-03");

export const info: SiteInfo = {
  business: "CoolAir HVAC",
  legalName: "CoolAir HVAC Services",
  industry: "home-services",
  address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
  city: "Hyderabad",
  phone: "+91 40 2340 1199",
  email: "service@coolairhvac.in",
  hours: [["Mon – Sun", "8 am – 9 pm"], ["Same-day repair", "Book before 2 pm"], ["AMC callouts", "Within 4 hours"]],
  updated: "1 December 2026",
  deposit: "Pay after the job. The ₹299 visiting charge is waived if you go ahead with the repair.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "ac-repair",
    name: "AC repair",
    tag: "Visit ₹299",
    photo: p.s.hvac,
    line: "Not cooling, leaking, tripping or noisy: diagnosed and fixed, usually on the first visit.",
    lead: "Our technician checks the indoor and outdoor units, tells you what's wrong and what it will cost, and fixes it with your go-ahead. We carry common spares such as capacitors, fan motors and sensors, so most repairs are done in one visit.",
    facts: [["Visit", "₹299, waived on repair"], ["Same day", "Book before 2 pm"], ["Warranty", "30 days on service, spares as per maker"], ["Brands", "All major brands"]],
    faq: [["What if it can't be fixed on the spot?", "We'll quote for the part and come back to fit it, usually within two days."], ["Do you repair inverter ACs?", "Yes, including PCB faults."]],
  },
  {
    slug: "jet-pump-cleaning",
    name: "Jet-pump deep clean",
    tag: "₹649",
    photo: p.gallery[0],
    line: "Coil and blower cleaned with a foam jet to restore airflow and remove mould.",
    lead: "A filter rinse isn't enough after a dusty summer. We cover the wall, foam-clean the indoor coil and blower, flush the drain and jet-wash the outdoor unit. It restores airflow, removes smells and helps the AC cool faster.",
    facts: [["Price", "₹649 per split AC"], ["Time", "About 60 minutes"], ["Includes", "Indoor and outdoor unit"], ["How often", "Before summer and after monsoon"]],
    faq: [["Will it make a mess?", "No, we cover the wall and furniture and use a drain bag."], ["How often should I service my AC?", "Every 3 to 4 months in heavy summer use. Rinse filters every two weeks."]],
  },
  {
    slug: "gas-charging",
    name: "Gas charging",
    tag: "From ₹2,200",
    photo: p.gallery[3],
    line: "Leak test, repair, vacuum and R32 or R410A top-up, with readings on your invoice.",
    lead: "A sealed AC shouldn't lose gas. If it's low, there's a leak, so we find and fix it first, vacuum the system and charge it to the correct pressure. The readings go on your invoice.",
    facts: [["From", "₹2,200"], ["Includes", "Leak test and vacuum"], ["Gases", "R32, R410A, R22"], ["Readings", "Printed on the invoice"]],
    faq: [["Is a gas top-up needed every year?", "No. If gas is low, there's a leak to fix first."], ["How long does it take?", "About 90 minutes including the leak test."]],
  },
  {
    slug: "installation",
    name: "Installation",
    tag: "₹1,499",
    photo: p.gallery[5],
    line: "Split, cassette and VRF installation with copper piping and vibration pads.",
    lead: "A good installation decides how well an AC works for years. We fit split ACs with copper piping, proper drain slope and vibration pads, and install cassette and VRF systems for offices after a site survey.",
    facts: [["Split AC", "₹1,499 (up to 3 m piping)"], ["Extra piping", "Charged per metre"], ["Commercial", "After a site survey"], ["Warranty", "1 year on installation work"]],
    faq: [["Do you supply the AC?", "No, we install units you've bought."], ["Can you relocate an existing AC?", "Yes, uninstallation is ₹599 plus installation."]],
  },
  {
    slug: "amc-plans",
    name: "AMC plans",
    tag: "From ₹1,499 a year",
    photo: p.gallery[4],
    line: "Scheduled services, gas and spares cover and fast callouts for homes and offices.",
    lead: "An annual contract keeps your ACs serviced on schedule. Basic includes two preventive services a year; Comprehensive adds a jet wash, gas top-up, spares and PCB cover and a 4-hour callout. Offices with VRF, ducted or chiller systems get a custom plan after a site survey.",
    facts: [["Basic", "₹1,499 per AC a year"], ["Comprehensive", "₹3,999 per AC a year"], ["Response", "4 hours (Comprehensive)"], ["Commercial", "Custom, 2-hour response"]],
    faq: [["Can I put just one AC on a plan?", "Yes, plans are priced per AC."], ["What isn't covered?", "Compressor replacement and physical damage are quoted separately."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Servicing": [["How often should I service my AC?", "Every 3 to 4 months in heavy summer use, and before the season starts. Rinse filters every two weeks."], ["Is a gas top-up needed every year?", "No. A sealed system shouldn't lose gas. If it's low, there's a leak, and we find and fix it first."]],
  "Visits & prices": [["What does the visit cost?", "₹299, waived if you go ahead with the repair."], ["Do you service all brands?", "Yes: split, window and cassette units from all major brands, including inverter models."]],
  "AMC": [["What's the difference between the plans?", "Basic covers two services a year; Comprehensive adds a jet wash, gas, spares and a 4-hour response."]],
};
