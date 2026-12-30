import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Nritya Dance Academy: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("academy-04");
export const to = sitePaths("academy-04");

export const info: SiteInfo = {
  business: "Nritya Dance Academy",
  legalName: "Nritya Dance Academy",
  industry: "coaching-academies",
  address: "100 Feet Road, Indiranagar, Bengaluru 560038",
  city: "Bengaluru",
  phone: "+91 80 4152 6620",
  email: "hello@nrityadance.in",
  hours: [["Weekdays", "6:30 am – 10:30 pm"], ["Weekends", "9 am – 7 pm"], ["Trial classes", "Free, any Level 1 class"]],
  updated: "1 December 2026",
  deposit: "Passes are paid monthly in advance. One pass works across styles at the same level.",
};

export const links = [
  { label: "Styles & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "bharatanatyam",
    name: "Bharatanatyam",
    tag: "Classical",
    photo: p.gallery[4],
    line: "Adavus to full margam, with live nattuvangam.",
    lead: "Classical Bharatanatyam from the first adavus to a full margam, taught with live nattuvangam. Beginners' batches run on Saturdays; intermediate on Tuesday and Thursday evenings.",
    facts: [["Levels", "Beginner to advanced"], ["Beginners", "Saturday 9 – 10:30 am"], ["Intermediate", "Tue & Thu evenings"], ["Teacher", "Kavya Pillai"]],
    faq: [["Is there an arangetram?", "For advanced students, when their teacher feels they're ready."]],
  },
  {
    slug: "contemporary",
    name: "Contemporary",
    tag: "Expressive",
    photo: p.gallery[3],
    line: "Floor work, release technique and choreography labs.",
    lead: "Floor work, release technique and improvisation, building to our choreography lab where students create their own pieces. Early-morning adult batches are popular.",
    facts: [["Levels", "1 to 4"], ["Adults", "Mon & Wed 6:30 am"], ["Includes", "Choreography lab"], ["Wear", "Bare feet, comfortable clothes"]],
    faq: [["Do I need dance experience?", "No, Level 1 starts from scratch."]],
  },
  {
    slug: "hip-hop",
    name: "Hip-hop",
    tag: "Street",
    photo: p.gallery[0],
    line: "Grooves, popping and freestyle cyphers every Friday.",
    lead: "Grooves, popping, locking and freestyle, with an open cypher every Friday evening. Kids' batches for ages 7 to 12 run on Saturdays.",
    facts: [["Levels", "Open level and kids"], ["Kids", "Saturday, ages 7–12"], ["Cypher", "Every Friday"], ["Wear", "Sneakers"]],
    faq: [["Is the cypher for beginners too?", "Yes, everyone's welcome to watch or join."]],
  },
  {
    slug: "ballet",
    name: "Ballet",
    tag: "Foundations",
    photo: p.gallery[5],
    line: "Graded ballet for ages 5 and up.",
    lead: "Graded ballet foundations for children from age five: posture, positions, barre work and simple combinations, with a clear grade-by-grade path.",
    facts: [["Ages", "5+"], ["Format", "Graded classes"], ["Timing", "Mon & Wed 4 pm"], ["Teacher", "Ananya Rao"]],
    faq: [["What should my child wear?", "A leotard and ballet shoes; we'll guide you after the trial."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Starting": [["I've never danced. Where do I start?", "Book a free trial in any Level 1 class. Your teacher will suggest the right style and batch afterwards."], ["What should I wear?", "Comfortable clothes you can move in. Sneakers for hip-hop, bare feet for contemporary and Bharatanatyam, ballet shoes for ballet."]],
  "Passes": [["Can I switch styles?", "Yes. Your monthly pass works across styles at the same level."]],
  "Showcase": [["Who performs at the showcase?", "Every student who completes a term performs at our December showcase."]],
};
