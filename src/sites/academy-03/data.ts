import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Swara Music School: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("academy-03");
export const to = sitePaths("academy-03");

export const info: SiteInfo = {
  business: "Swara Music School",
  legalName: "Swara Music School",
  industry: "coaching-academies",
  address: "Karve Road, Kothrud, Pune 411038",
  city: "Pune",
  phone: "+91 20 2546 3380",
  email: "hello@swaramusic.in",
  hours: [["Weekdays", "3 – 9 pm"], ["Weekends", "9 am – 7 pm"], ["Practice rooms", "Free to book on weekdays"]],
  updated: "1 December 2026",
  deposit: "Fees are paid monthly in advance. A one-time registration fee of ₹1,000 applies, and siblings get 10% off.",
};

export const links = [
  { label: "Courses & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "piano",
    name: "Piano",
    tag: "₹4,200 / month",
    photo: p.gallery[1],
    line: "Graded exams 1–8, plus pop and film-music tracks.",
    lead: "Private piano lessons for ages six and up, with Daniel Sequeira and team. Follow the graded-exam path from grade 1 to 8, or learn the pop and film songs you love.",
    facts: [["Fee", "₹4,200 / month"], ["Format", "4 private lessons a month"], ["Ages", "6+"], ["Exams", "Grades 1–8"]],
    faq: [["Do we need a piano at home?", "A keyboard is fine to start; practice rooms are free on weekdays."]],
  },
  {
    slug: "guitar",
    name: "Guitar",
    tag: "₹3,600 / month",
    photo: p.gallery[0],
    line: "Acoustic and electric, chords to lead, with a monthly jam night.",
    lead: "Group guitar classes of four, acoustic or electric, from first chords to lead playing, with a jam night every month where students play together.",
    facts: [["Fee", "₹3,600 / month"], ["Format", "8 classes a month, groups of 4"], ["Ages", "8+"], ["Extra", "Monthly jam night"]],
    faq: [["Acoustic or electric?", "Either; most start on acoustic."]],
  },
  {
    slug: "violin",
    name: "Violin",
    tag: "₹4,000 / month",
    photo: p.gallery[2],
    line: "Western classical, with a Carnatic-violin option.",
    lead: "Private violin lessons in the Western classical tradition, with the option to learn Carnatic violin, for students aged six and up.",
    facts: [["Fee", "₹4,000 / month"], ["Format", "4 private lessons a month"], ["Ages", "6+"], ["Styles", "Western or Carnatic"]],
    faq: [["What size violin does a child need?", "We'll measure at the trial and advise."]],
  },
  {
    slug: "hindustani-vocal",
    name: "Hindustani vocal",
    tag: "₹3,200 / month",
    photo: p.s.music,
    line: "Riyaz, raga study and graded exams, with Pt. Anand Kulkarni.",
    lead: "Group vocal classes of six, led by Pt. Anand Kulkarni of the Kirana gharana: riyaz, raga study and preparation for national graded exams.",
    facts: [["Fee", "₹3,200 / month"], ["Format", "8 classes a month, groups of 6"], ["Ages", "7+"], ["Teacher", "Pt. Anand Kulkarni"]],
    faq: [["Do I need to read notation?", "No, we teach by ear and with sargam."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Starting": [["What age can my child start?", "Piano and violin from 6, vocal from 7 and guitar from 8. Adults of any age are welcome."], ["Do I need my own instrument?", "Not for the first month. Practice rooms with instruments are free to book on weekdays."]],
  "Exams": [["Do you prepare students for graded exams?", "Yes. Our teachers prepare students for international and national graded music exams at every level."]],
  "Fees": [["Are there any extra fees?", "A one-time registration fee of ₹1,000. Siblings get 10% off."]],
};
