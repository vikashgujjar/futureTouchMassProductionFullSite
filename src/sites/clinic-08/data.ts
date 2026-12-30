import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* OrthoMove Physio: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("clinic-08");
export const to = sitePaths("clinic-08");

export const info: SiteInfo = {
  business: "OrthoMove Physio",
  legalName: "OrthoMove Physio",
  industry: "clinics",
  address: "100 Feet Road, Indiranagar, Bengaluru 560038",
  city: "Bengaluru",
  phone: "+91 80 4999 1212",
  email: "hello@orthomove.in",
  hours: [["Mon – Sat", "7 am – 9 pm"], ["Sunday", "8 am – 1 pm"], ["Rehab gym", "Open with a physio on the floor"]],
  updated: "1 December 2026",
  deposit: "Sessions are paid at the clinic. The 10-session rehab pack is paid in advance and valid for 3 months.",
};

export const links = [
  { label: "Treatment & rates", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "acl-knee",
    name: "ACL & knee",
    tag: "Post-surgery to return-to-sport",
    photo: p.hero,
    line: "From the day after ACL surgery to a return-to-sport test.",
    lead: "ACL rehab is a long road, and we plan every stage with you: reducing swelling and getting the knee straight after surgery, rebuilding strength in the gym, then running, cutting and jumping. Quad strength is tested every two weeks, and you go back to sport only after passing our return-to-sport test.",
    facts: [["Assessment", "₹1,200"], ["Rehab pack", "10 sessions · ₹8,000"], ["Strength tests", "Every 2 weeks"], ["Return to sport", "After a pass/fail test"]],
    faq: [["How long is ACL rehab?", "Usually nine months or more after surgery before returning to cutting sports."], ["Do you treat knee pain without surgery?", "Yes, most runner's knee and tendon problems improve with rehab."]],
  },
  {
    slug: "back-neck",
    name: "Back & neck",
    tag: "₹900 a session",
    photo: p.tall,
    line: "Disc problems, sciatica and desk-posture pain.",
    lead: "Most back and neck pain settles with the right mix of hands-on treatment, movement and strength work. We find what's driving yours, ease the pain and then build the strength that stops it coming back, with exercises that fit around a desk job.",
    facts: [["Assessment", "₹1,200"], ["Sessions", "₹900 each"], ["Typical", "4–6 sessions"], ["Includes", "Home exercise plan"]],
    faq: [["Do I need an MRI first?", "Usually not. We'll refer you if anything needs imaging."], ["Should I rest my back?", "Gentle movement usually helps more than bed rest."]],
  },
  {
    slug: "shoulder",
    name: "Shoulder",
    tag: "₹900 a session",
    photo: p.gallery[3],
    line: "Rotator cuff problems, frozen shoulder and dislocations.",
    lead: "Shoulder problems are common in swimmers, cricketers, gym-goers and anyone over forty. We assess movement and strength, treat pain and stiffness, and rebuild the rotator cuff so the shoulder is stable for your sport.",
    facts: [["Assessment", "₹1,200"], ["Sessions", "₹900 each"], ["Conditions", "Rotator cuff, frozen shoulder, dislocations"], ["Includes", "Strength testing"]],
    faq: [["How long does frozen shoulder take?", "It can take many months; physio helps keep movement and ease pain."], ["Can I keep training?", "Usually with changes; we'll tell you what to avoid."]],
  },
  {
    slug: "sports-rehab",
    name: "Sports rehab",
    tag: "10 sessions · ₹8,000",
    photo: p.gallery[1],
    line: "Supervised strength work so the injury doesn't come back.",
    lead: "The rehab pack is for anyone coming back from injury who wants supervised loading in our gym: ten sessions with a physio on the floor, progressive strength work and a return-to-sport test at the end.",
    facts: [["Price", "₹8,000 for 10 sessions"], ["Valid", "3 months"], ["Includes", "Return-to-sport testing"], ["Where", "Our rehab gym"]],
    faq: [["Can I share the pack?", "No, it's for one person."], ["What if I'm ready sooner?", "Unused sessions can be used for check-ups within 3 months."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Before you come": [["Do I need a doctor's referral?", "No. We'll refer you to a doctor if anything needs imaging or a specialist."], ["What should I wear?", "Shorts and a T-shirt, and trainers for rehab."]],
  "Treatment": [["How many sessions will I need?", "Most sprains and strains improve in 4 to 6 sessions. Post-surgical rehab takes longer; we'll give you a timeline at the assessment."]],
  "Payment": [["How much is an assessment?", "₹1,200 for 60 minutes, including strength testing and a written plan."]],
};
