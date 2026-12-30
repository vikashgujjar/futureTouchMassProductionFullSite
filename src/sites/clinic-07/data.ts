import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Derma Studio: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("clinic-07");
export const to = sitePaths("clinic-07");

export const info: SiteInfo = {
  business: "Derma Studio",
  legalName: "Derma Studio",
  industry: "clinics",
  address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
  city: "Hyderabad",
  phone: "+91 40 4852 3636",
  email: "care@dermastudio.in",
  hours: [["Tue – Sun", "10 am – 7 pm"], ["Monday", "Closed"], ["Consultations", "By appointment"]],
  updated: "1 December 2026",
  deposit: "The ₹900 consultation fee is adjusted against your first treatment. Treatment plans are priced per session in writing.",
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
    slug: "acne-scars",
    name: "Acne & scars",
    tag: "Plan after consultation",
    photo: p.gallery[0],
    line: "Treatment for active acne and the marks it leaves, for teenagers and adults.",
    lead: "Acne is the most common reason people see us, from teenagers to adults in their forties. We treat active acne first with the right prescriptions and peels, then plan scar treatment with lasers once the skin is calm. Teenagers come with a parent for the first visit.",
    facts: [["Starts with", "₹900 consultation"], ["Peels", "From ₹3,500 a session"], ["Laser for scars", "From ₹6,000 a session"], ["Sessions", "Usually 4–6"]],
    faq: [["Do you treat teenagers?", "Yes, with a parent present for the first visit."], ["Is there downtime?", "Light peels: none. Fractional laser: 3–5 days of redness."]],
  },
  {
    slug: "pigmentation",
    name: "Pigmentation",
    tag: "From ₹3,500",
    photo: p.gallery[4],
    line: "Melasma, sun spots, freckles and uneven tone, treated carefully for Indian skin.",
    lead: "Pigmentation needs care on Indian skin, because aggressive treatment can make it worse. Dr. Ananya Reddy specialises in skin of colour and combines sun protection, prescription creams, peels and gentle laser where appropriate.",
    facts: [["Peels", "From ₹3,500"], ["Laser", "From ₹6,000"], ["Doctor", "Dr. Ananya Reddy"], ["Sessions", "Usually 4–6"]],
    faq: [["Will pigmentation come back?", "It can, especially melasma; sun protection and maintenance help."], ["Is laser safe on darker skin?", "Yes, with the right settings and an experienced dermatologist."]],
  },
  {
    slug: "hair-fall",
    name: "Hair fall",
    tag: "Plan after consultation",
    photo: p.s.consult,
    line: "Finding the cause of hair fall, with tests and treatment plans that suit it.",
    lead: "Hair fall has many causes: stress, thyroid, iron, hormones or genetics. Dr. Vikram Desai examines your scalp, may suggest blood tests and then recommends a plan, which may include medicines, scalp treatments or referral for hair restoration.",
    facts: [["Starts with", "₹900 consultation"], ["Doctor", "Dr. Vikram Desai"], ["May include", "Blood tests, medicines, scalp treatments"], ["Review", "After 3 months"]],
    faq: [["How long before I see results?", "Usually three to six months."], ["Is hair fall after illness normal?", "Often, yes; it usually settles in a few months. We'll check."]],
  },
  {
    slug: "injectables",
    name: "Injectables",
    tag: "From ₹12,000",
    photo: p.gallery[1],
    line: "Anti-wrinkle injections and fillers, conservatively dosed.",
    lead: "For fine lines and lost volume, we use anti-wrinkle injections and fillers sparingly, aiming for a rested look rather than a changed face. We'll tell you if we think you don't need them.",
    facts: [["From", "₹12,000"], ["Approach", "Conservative dosing"], ["Downtime", "Little or none"], ["Review", "Two weeks after"]],
    faq: [["How long do results last?", "Anti-wrinkle injections about 3–4 months; fillers longer."], ["Is there bruising?", "Sometimes, mild and short-lived."]],
  },
  {
    slug: "peels-lasers",
    name: "Peels & lasers",
    tag: "From ₹3,500",
    photo: p.gallery[2],
    line: "Medical peels and lasers for acne, pigment, scars and texture.",
    lead: "Medical peels and lasers can improve acne, pigment, scars and skin texture. We choose the treatment for your skin type and concern, and plan sessions around your calendar so redness doesn't clash with an event.",
    facts: [["Peels", "From ₹3,500"], ["Lasers", "From ₹6,000"], ["Downtime", "None to 5 days, depending on treatment"], ["Sessions", "Usually 3–6"]],
    faq: [["Can I do this before a wedding?", "Yes, with enough time; start two to three months before."], ["Do lasers hurt?", "We use numbing cream; most people feel warmth and mild stinging."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Your visit": [["Should I stop my skincare before visiting?", "No. Come with your usual routine and bring your products so we can review them."], ["How much is a consultation?", "₹900, adjusted against your first treatment."]],
  "Treatments": [["How many sessions will I need?", "Most peels and laser plans run 4 to 6 sessions, a few weeks apart."], ["Is there downtime?", "Most treatments have little or none. A few cause redness for one to five days."]],
  "Products": [["Will I be prescribed products?", "Only what your skin needs. We don't sell an in-house product line."]],
};
