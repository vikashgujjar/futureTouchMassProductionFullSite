import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Champions Sports Academy: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("academy-07");
export const to = sitePaths("academy-07");

export const info: SiteInfo = {
  business: "Champions Sports Academy",
  legalName: "Champions Sports Academy",
  industry: "coaching-academies",
  address: "Gachibowli, Hyderabad 500032",
  city: "Hyderabad",
  phone: "+91 40 4020 1188",
  email: "play@championsacademy.in",
  hours: [["Weekdays", "6 – 9 am and 4 – 8 pm"], ["Weekends", "6 am – 12 pm"], ["Free trials", "Saturdays, 7 am"]],
  updated: "1 December 2026",
  deposit: "Fees are paid monthly in advance. Summer camp is paid at booking. 10% sibling discount.",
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
    slug: "football",
    name: "Football",
    tag: "Under-6 to under-17",
    photo: p.gallery[2],
    line: "Licensed coaches, league fixtures every month.",
    lead: "Age-group football from under-6 to under-17 on floodlit full-size pitches: technique, small-sided games and tactics, with league fixtures every month.",
    facts: [["Ages", "Under-6 to under-17"], ["Coaches", "Licensed"], ["Matches", "Monthly league fixtures"], ["Head coach", "Sameer Ali"]],
    faq: [["Are boots included?", "No, boots are the player's own; jersey and bib are included."]],
  },
  {
    slug: "cricket",
    name: "Cricket",
    tag: "Under-10 to under-17",
    photo: p.gallery[4],
    line: "Turf wickets, bowling machine and video analysis.",
    lead: "Batting, bowling and fielding on turf wickets, with a bowling machine and video analysis of every player's technique, led by a former first-class batsman.",
    facts: [["Ages", "Under-10 to under-17"], ["Facilities", "Turf wickets, bowling machine"], ["Includes", "Video analysis"], ["Head coach", "Prakash Rao"]],
    faq: [["Do players need their own kit?", "Pads, gloves and bats are the player's own."]],
  },
  {
    slug: "athletics",
    name: "Athletics",
    tag: "Ages 8+",
    photo: p.gallery[5],
    line: "Sprints, middle distance and jumps on a 400 m track.",
    lead: "Sprints, middle distance, long jump and high jump on our 400 m synthetic track, with technique work and regular timed trials.",
    facts: [["Ages", "8 and up"], ["Track", "400 m synthetic"], ["Events", "Sprints, middle distance, jumps"], ["Testing", "Every term"]],
    faq: [["Do you enter competitions?", "Yes, selected athletes compete in district meets."]],
  },
  {
    slug: "mini-movers",
    name: "Mini Movers",
    tag: "Ages 3 – 5",
    photo: p.s.sports,
    line: "Balance, coordination and team games.",
    lead: "Fun weekend sessions for ages three to five: balance, running, catching, kicking and simple team games, to build confidence before any one sport.",
    facts: [["Ages", "3 to 5"], ["When", "Weekend mornings"], ["Length", "45 minutes"], ["Parents", "Welcome to watch"]],
    faq: [["Does a parent need to stay?", "Yes, nearby, for this age group."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Ages": [["What age groups do you coach?", "Football from under-6 to under-17, cricket from under-10 to under-17, athletics from age 8, and Mini Movers for ages 3 to 5."]],
  "Kit": [["Is kit included in the fees?", "The academy jersey and training bib are included. Boots, pads and gloves are the player's own."]],
  "Weather": [["What happens when it rains?", "Sessions move to our covered turf and fitness hall, so training continues through the monsoon."]],
  "Matches": [["Do players get selected for tournaments?", "Squads are picked every term from training performance. Every player gets match time in the inter-academy league."]],
};
