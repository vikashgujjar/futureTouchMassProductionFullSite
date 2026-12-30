import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Grandmaster Chess Club: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("academy-09");
export const to = sitePaths("academy-09");

export const info: SiteInfo = {
  business: "Grandmaster Chess Club",
  legalName: "Grandmaster Chess Club",
  industry: "coaching-academies",
  address: "Luz Church Road, Mylapore, Chennai 600004",
  city: "Chennai",
  phone: "+91 44 2498 3310",
  email: "play@gmchessclub.in",
  hours: [["Weekdays", "4 – 9 pm"], ["Saturday", "Rapid arena, 3 – 8 pm"], ["Sunday", "10 am – 6 pm"]],
  updated: "1 December 2026",
  deposit: "Programme fees are paid monthly in advance. Tournament entry fees are separate.",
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
    slug: "pawn",
    name: "Pawn",
    tag: "Beginners · ₹2,800 / month",
    photo: p.gallery[2],
    line: "Rules, checkmates and opening principles, from age 5.",
    lead: "For complete beginners from age five: how the pieces move, basic checkmates, opening principles and how to avoid the classic early traps.",
    facts: [["For", "Beginners, ages 5+"], ["Fee", "₹2,800 / month"], ["Classes", "Twice a week"], ["Coach", "Suresh Babu"]],
    faq: [["Can adults join Pawn?", "Yes, we have adult beginner groups."]],
  },
  {
    slug: "knight",
    name: "Knight",
    tag: "800 – 1400 · ₹3,600 / month",
    photo: p.gallery[5],
    line: "Tactics, endgames and first tournaments.",
    lead: "For players rated roughly 800 to 1400: tactics, essential endgames, playing with a clock and preparing for your first rated tournaments.",
    facts: [["Rating", "800 – 1400"], ["Fee", "₹3,600 / month"], ["Classes", "Twice a week"], ["Includes", "Saturday rapid arena"]],
    faq: [["Will my child play tournaments?", "We'll recommend suitable ones once they're ready."]],
  },
  {
    slug: "rook",
    name: "Rook",
    tag: "1400 – 1900 · ₹4,800 / month",
    photo: p.gallery[4],
    line: "Opening repertoire and positional play.",
    lead: "For players rated roughly 1400 to 1900: building an opening repertoire, positional understanding, and detailed reviews of your tournament games.",
    facts: [["Rating", "1400 – 1900"], ["Fee", "₹4,800 / month"], ["Classes", "Twice a week"], ["Coach", "Karthik Raman"]],
    faq: [["Do you review my games?", "Yes, game reviews are a core part of Rook."]],
  },
  {
    slug: "king",
    name: "King",
    tag: "1900+ · by selection",
    photo: p.gallery[1],
    line: "Tournament preparation with a senior coach.",
    lead: "For strong players rated above 1900: individual tournament preparation, opponent research and training plans with our senior coaches. Places are by selection.",
    facts: [["Rating", "1900+"], ["Fee", "On selection"], ["Format", "Small group and one-to-one"], ["Coach", "Revathi Sundar"]],
    faq: [["How are players selected?", "Through an assessment game and a review of recent results."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Starting": [["How do I know which programme to join?", "Book a free assessment game. A coach will recommend the right programme in writing."]],
  "Tournaments": [["Do I have to play tournaments?", "No, but the Saturday rapid arena is free for all students and great practice."]],
  "Fees": [["Are tournament fees included?", "The Saturday rapid arena is included. Monthly rated tournament entry is separate."]],
};
