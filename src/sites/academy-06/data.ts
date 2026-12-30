import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Little Explorers Learning Centre: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("academy-06");
export const to = sitePaths("academy-06");

export const info: SiteInfo = {
  business: "Little Explorers Learning Centre",
  legalName: "Little Explorers Learning Centre",
  industry: "coaching-academies",
  address: "ITPL Main Road, Whitefield, Bengaluru 560066",
  city: "Bengaluru",
  phone: "+91 80 4123 9900",
  email: "hello@littleexplorers.in",
  hours: [["Preschool", "Mon – Fri, 9 am – 12:30 pm"], ["After-school club", "Mon – Fri, 1 – 6:30 pm"], ["School visits", "By appointment"]],
  updated: "1 December 2026",
  deposit: "Fees are paid each term in advance. The admission fee is paid once and is not refundable.",
};

export const links = [
  { label: "Programmes & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "playgroup",
    name: "Playgroup",
    tag: "1.5 – 3 yrs · ₹9,500 / month",
    photo: p.gallery[1],
    line: "Sensory play, music and first friendships, 3 hours a day.",
    lead: "Three gentle hours a day of sensory play, music, movement and stories, with one adult for every six children, so your toddler builds confidence and first friendships.",
    facts: [["Ages", "1.5 to 3 years"], ["Hours", "9 am – 12 pm"], ["Ratio", "1 adult : 6 children"], ["Fee", "₹9,500 / month"]],
    faq: [["Does my child need to be toilet trained?", "No, our helpers manage nappies."]],
  },
  {
    slug: "nursery-kg",
    name: "Nursery & KG",
    tag: "3 – 6 yrs · ₹12,000 / month",
    photo: p.hero,
    line: "Phonics, numbers and Montessori materials, at their own pace.",
    lead: "Phonics, early numbers, Montessori materials, art and outdoor play, so children are ready for big school, at their own pace and without pressure.",
    facts: [["Ages", "3 to 6 years"], ["Hours", "9 am – 12:30 pm"], ["Ratio", "1 teacher + 1 helper per 15"], ["Fee", "₹12,000 / month"]],
    faq: [["Do you give homework?", "No, learning happens at school through play."]],
  },
  {
    slug: "after-school",
    name: "After-school club",
    tag: "6 – 10 yrs · ₹6,500 / month",
    photo: p.gallery[3],
    line: "Homework help, STEM tinkering, art and outdoor games.",
    lead: "After school, children get help with homework, then time for STEM tinkering, art and outdoor games, with a healthy snack, until parents collect them.",
    facts: [["Ages", "6 to 10 years"], ["Hours", "1 – 6:30 pm"], ["Includes", "Homework help and snack"], ["Fee", "₹6,500 / month"]],
    faq: [["Do you pick up from school?", "Yes, from nearby schools in our vans."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Ratios": [["What's the teacher-to-child ratio?", "One adult for every six children in playgroup, and one teacher and one helper for every 15 children in nursery and KG."]],
  "Meals": [["Are meals provided?", "Yes. A fresh, nut-free morning snack and lunch cooked in our kitchen, with a weekly menu shared on the parent app."]],
  "Settling in": [["How does settling-in work?", "The first week is gradual: one hour on day one, building to the full day, with a parent nearby for the first two days."]],
};
