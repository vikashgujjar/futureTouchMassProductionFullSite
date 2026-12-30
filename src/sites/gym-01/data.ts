import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Ironclad: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("gym-01");
export const to = sitePaths("gym-01");
const g3 = getPhotos("gym-03");
const g2 = getPhotos("gym-02");
/** Extra real photos for the website, none with logos or shirtless lifters. */
export const extra = { equipment: g3.gallery[3], womanLift: g3.gallery[2], barbell: g2.s.strength, dumbbells: p.gallery[0], ropes: p.gallery[5], floor: g3.about };

export const info: SiteInfo = {
  business: "Ironclad",
  legalName: "Ironclad Strength Club",
  industry: "gyms-fitness",
  address: "Unit 4, Marol Industrial Estate, Andheri East, Mumbai 400059",
  city: "Mumbai",
  phone: "+91 99300 11220",
  email: "lift@ironcladstrength.in",
  hours: [["Open gym", "5 am – 11 pm, 7 days"], ["Coached sessions", "6 am – 10 am & 5 pm – 10 pm"], ["Strongman", "Saturdays, 8 am – 12 pm"]],
  updated: "1 December 2026",
  deposit: "Memberships are paid monthly in advance. Personal-coaching packs are paid when you book and are valid for 60 days.",
};

export const links = [
  { label: "Training & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  no: string;
  name: string;
  lifts: string;
  price: string;
  photo: PhotoData;
  line: string;
  lead: string;
  block: [string, string, string][];
  gets: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "powerlifting", no: "01", name: "Powerlifting", lifts: "Squat · Bench · Deadlift", price: "From ₹6,500/mo", photo: p.s.strength,
    line: "Periodised programmes for meet prep or raw strength.",
    lead: "Three lifts, done properly, for years. Your coach writes a periodised programme around your numbers and your calendar, checks your technique every week, and handles you on the platform when you compete.",
    block: [["Week 1 · Volume", "5 × 5", "72%"], ["Week 2 · Volume", "5 × 4", "77%"], ["Week 3 · Intensity", "4 × 3", "83%"], ["Week 4 · Peak", "3 × 2", "89%"], ["Week 5 · Deload", "3 × 3", "65%"]],
    gets: ["A programme built from your own maxes", "Weekly technique session with your coach", "Video review of top sets", "Attempt selection and handling at meets", "Federation-spec bars, plates and benches", "Belts, wraps and chalk on the floor"],
    faq: [["Do I have to compete?", "No. Most members never do. The programme works the same whether your goal is a meet or just getting strong."], ["How often will I train?", "Usually three or four sessions a week, around 75 minutes each."]],
  },
  {
    slug: "strongman", no: "02", name: "Strongman", lifts: "Stones · Yoke · Log · Sled", price: "₹1,200 / Saturday", photo: g3.gallery[1],
    line: "Stones, yokes, logs and sleds every Saturday morning.",
    lead: "Strongman is strength you can carry. Every Saturday from 8 am, the car park becomes an event floor: Atlas stones, a yoke, logs, axles, farmer's handles and a sled, with a coach who teaches each one from scratch.",
    block: [["Warm-up", "Sled drags", "10 min"], ["Event 1", "Log clean & press", "5 × 3"], ["Event 2", "Yoke walk", "4 × 20 m"], ["Event 3", "Atlas stones", "5 × 1 per stone"], ["Finisher", "Farmer's walk", "3 × 30 m"]],
    gets: ["Atlas stones from 40 to 160 kg", "Yoke, logs, axle and farmer's handles", "A coach for every eight lifters", "Tacky and sleeves provided", "Open to members and day-pass lifters", "Monthly in-house competition"],
    faq: [["Do I need to be strong already?", "No. Stones and logs start light. Your first Saturday is spent learning each event."], ["Can women join?", "Yes, and they do every week. Implements start light for everyone."]],
  },
  {
    slug: "olympic-lifting", no: "03", name: "Olympic lifting", lifts: "Snatch · Clean & jerk", price: "From ₹6,500/mo", photo: p.hero,
    line: "Snatch and clean & jerk, coached from the first PVC pipe.",
    lead: "The fastest lifts in the sport and the most technical. We start with a PVC pipe, then a training bar, and build the snatch and the clean & jerk in stages, with drills, video and a coach watching every rep.",
    block: [["Drill", "Snatch from hang", "5 × 3"], ["Main", "Clean & jerk", "6 × 2 @ 75%"], ["Strength", "Front squat", "4 × 4"], ["Pull", "Snatch pull", "4 × 3"], ["Core", "Overhead hold", "3 × 20 s"]],
    gets: ["Dedicated lifting platforms with bumper plates", "Training bars from 10 kg", "Drill progressions for every stage", "Slow-motion video on every session", "Mobility work for ankles, hips and shoulders", "Meet entry and handling"],
    faq: [["Is it safe to drop the bar?", "On our platforms, yes. Bumper plates and rubber floors are built for it."], ["How long until I can snatch?", "Most members are snatching with a bar in four to six weeks."]],
  },
  {
    slug: "coached-1-1", no: "04", name: "Coached 1:1", lifts: "Any lift · any goal", price: "From ₹14,000/mo", photo: p.s.coaching,
    line: "Technique work with a coach who has competed at national level.",
    lead: "For lifters who want a coach in the room for every session. Two coached sessions a week, a programme that changes as you do, nutrition planning, and video analysis between sessions.",
    block: [["Session 1", "Main lift + accessories", "75 min"], ["Session 2", "Second lift + weak points", "75 min"], ["Between", "Video review", "Every week"], ["Monthly", "Nutrition check-in", "30 min"], ["Every 8 weeks", "Test day", "New maxes"]],
    gets: ["Two 1:1 sessions a week", "Programme adjusted every week", "Nutrition planning and check-ins", "Video analysis of every top set", "Open-gym access, 5 am – 11 pm", "Meet handling included"],
    faq: [["Can I choose my coach?", "Yes. Tell us your goals and we'll introduce you to the coaches who fit."], ["Do sessions roll over?", "Missed sessions with 12 hours' notice can be made up within the same month."]],
  },
  {
    slug: "barbell-basics", no: "05", name: "Barbell basics", lifts: "Your first three sessions", price: "Free for new members", photo: p.about,
    line: "Three coached sessions on the squat, bench and deadlift before you train alone.",
    lead: "Strong is a skill, not a starting point. Every new member begins with three coached sessions: one each for the squat, the bench press and the deadlift, so the first time you load a bar on your own, you know exactly what to do.",
    block: [["Session 1", "The squat", "60 min"], ["Session 2", "The bench press", "60 min"], ["Session 3", "The deadlift", "60 min"], ["After", "Your first programme", "Written for you"], ["Week 4", "Form check", "Free"]],
    gets: ["Three 1:1 sessions with a coach", "Bracing, breathing and set-up", "Safe bailing from a squat and bench", "Your starting weights, worked out with you", "A simple first programme", "A form check one month later"],
    faq: [["I've never lifted. Is that OK?", "Yes, that's exactly what these sessions are for. Most of our members started here."], ["What should I wear?", "Flat shoes and clothes you can squat in. We have belts and chalk."]],
  },
];

export const plans = [
  { n: "Lifter", pr: "₹3,500", f: ["Open-gym access 5 am – 11 pm", "Platform booking", "Monthly form check"] },
  { n: "Athlete", pr: "₹6,500", f: ["Everything in Lifter", "Programme from a coach", "Weekly technique session", "Meet handling"], hot: true },
  { n: "Pro", pr: "₹14,000", f: ["Everything in Athlete", "2 × 1:1 sessions a week", "Nutrition planning", "Video analysis"] },
];

export const records: [string, number, string][] = [
  ["Deadlift", 320, "Vikrant S. · 105 kg class"],
  ["Squat", 275, "Vikrant S. · 105 kg class"],
  ["Bench", 190, "Imran K. · 93 kg class"],
  ["Women's deadlift", 190, "Tanvi M. · 63 kg class"],
];

/** Weights for the bar loader, kg. */
export const loads = [60, 100, 140, 180, 220];

export const meets: [string, string, string][] = [
  ["Sun 17 Jan 2027", "Winter Open · in-house meet", "Full power · all levels"],
  ["Sat 20 Feb 2027", "Strongman Saturday Showdown", "Stones, yoke, log"],
  ["Sun 18 Apr 2027", "Spring Open · in-house meet", "Full power · novices welcome"],
];

export const team = [
  { n: "Rohan Mehta", r: "Head coach · powerlifting", photo: p.team[0] },
  { n: "Kunal Desai", r: "Strongman & Olympic lifting", photo: p.team[1] },
];

export const faq: Record<string, [string, string][]> = {
  "Starting out": [
    ["I've never lifted. Can I still join?", "Yes. Every new member gets three coached sessions on the squat, bench and deadlift before training alone. Strong is a skill, not a starting point."],
    ["Do I need my own belt and shoes?", "No. We have belts, wrist wraps and chalk on the floor. Most members buy their own shoes after the first month."],
    ["Is there a free trial?", "Yes. Book a free session and a coach will take you through a squat, bench and deadlift."],
  ],
  "Membership": [
    ["Can I pause my membership?", "Up to 60 days a year for travel, exams or injury, with no fee."],
    ["Can I cancel?", "Monthly memberships can be cancelled with 30 days' notice."],
  ],
  "Competing": [
    ["Do you host meets?", "Four in-house meets a year, plus a team that travels to state and national federation events."],
    ["Will a coach handle me at a meet?", "Yes, on the Athlete and Pro plans: warm-ups, attempt selection and everything on the day."],
  ],
};
