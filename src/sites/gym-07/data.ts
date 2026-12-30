import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Ascend Box: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("gym-07");
export const to = sitePaths("gym-07");

export const info: SiteInfo = {
  business: "Ascend Box",
  legalName: "Ascend Box Fitness",
  industry: "gyms-fitness",
  address: "80 Feet Road, 4th Block, Koramangala, Bengaluru 560034",
  city: "Bengaluru",
  phone: "+91 80 4126 5530",
  email: "coach@ascendbox.in",
  hours: [["Mon – Fri", "6 am – 9 pm"], ["Saturday", "8 am – 12 noon"], ["Sunday", "9 – 10:30 am"]],
  updated: "1 December 2026",
  deposit: "Memberships are paid monthly in advance and the On-ramp is paid before your first session. Drop-ins are paid on the day.",
};

export const links = [
  { label: "Classes & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  kg: number;
  tag: string;
  photo: PhotoData;
  line: string;
  lead: string;
  wod: { name: string; type: string; parts: string[] };
  week: [string, string][];
  for: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "group-wods",
    name: "Group WODs",
    kg: 24,
    tag: "60 min · up to 16",
    photo: p.s.hiit,
    line: "Coached classes: a strength piece, then a metcon. Every movement scales.",
    lead: "The heart of the box. Every class starts with a warm-up and a strength or skill block, then a conditioning workout you do together. A coach sets your weights and scales every movement, from first-timers to competitors.",
    wod: { name: "Ascent", type: "18 min AMRAP", parts: ["12 wall balls (9/6 kg)", "9 toes-to-bar", "6 power cleans (60/40 kg)", "200 m run"] },
    week: [["Mon", "Squat + short metcon"], ["Tue", "Gymnastics + intervals"], ["Wed", "Olympic lift + chipper"], ["Thu", "Engine day"], ["Fri", "Deadlift + partner WOD"]],
    for: ["Anyone who's done the On-ramp", "People who like a crowd", "General fitness", "Competitors who want a team"],
    faq: [
      ["Do I need to be fit already?", "No. Every workout scales: lighter weights, fewer reps, simpler movements."],
      ["How many times a week?", "Three is a great start. The 3× week membership is ₹5,500 a month."],
    ],
  },
  {
    slug: "on-ramp",
    name: "On-ramp",
    kg: 8,
    tag: "4 weeks · 8 sessions",
    photo: p.s.coaching,
    line: "Four weeks of small-group basics before you join regular classes.",
    lead: "Eight coached sessions over four weeks, in a group of up to six. You learn the squat, hinge, press and the core lifts with an empty bar, plus pull-up progressions and pacing on the rower, and finish with your first WODs.",
    wod: { name: "First Climb", type: "10 min, for quality", parts: ["10 air squats", "10 ring rows", "10 kettlebell deadlifts", "250 m row"] },
    week: [["Week 1", "Movement basics: squat, hinge, press"], ["Week 2", "Gymnastics & engine: pull-ups, rowing"], ["Week 3", "Barbell skills: clean, jerk, snatch"], ["Week 4", "First WODs with the group"]],
    for: ["Complete beginners", "Gym-goers new to functional fitness", "Anyone coming back after a long break"],
    faq: [
      ["How much is it?", "₹6,000 for all eight sessions. If you join as a member afterwards, your first month is ₹1,000 less."],
      ["Can I skip it?", "If you've trained at another box, a single assessment session can replace it."],
    ],
  },
  {
    slug: "olympic-lifting",
    name: "Olympic lifting",
    kg: 20,
    tag: "75 min · up to 8",
    photo: p.s.strength,
    line: "Snatch and clean & jerk technique, in blocks of eight weeks.",
    lead: "Two technical sessions a week for eight weeks, focused on the snatch and the clean & jerk. Small groups, video feedback after every session, and a test day at the end of each block.",
    wod: { name: "Pull & Catch", type: "Every 90 s × 10", parts: ["1 snatch pull", "1 hang snatch", "1 overhead squat", "Build to a heavy single"] },
    week: [["Tue", "Snatch day (7 pm)"], ["Sat", "Clean & jerk day (10 am)"], ["Week 8", "Test day"]],
    for: ["Members wanting cleaner lifts", "Competitors", "Strength athletes adding speed"],
    faq: [
      ["Is it included in membership?", "It's included in Unlimited, and ₹2,500 per block for 3× week members."],
      ["Do I need my own shoes?", "Lifting shoes help but aren't needed; flat trainers are fine to start."],
    ],
  },
  {
    slug: "engine",
    name: "Engine",
    kg: 16,
    tag: "45 min · up to 12",
    photo: p.s.cardio,
    line: "Rower, bike and run intervals that build your aerobic base.",
    lead: "Thursday evenings and Sunday mornings: long intervals on the rower, air bike and the road outside. Pacing is everything, so every session tells you a target for each piece.",
    wod: { name: "Long Haul", type: "5 rounds, for time", parts: ["500 m row", "15 cal air bike", "400 m run", "Rest 1:00"] },
    week: [["Thu", "Intervals (7 pm)"], ["Sun", "Community workout (9 am)"]],
    for: ["Anyone who gasses out in metcons", "Runners", "People training for an event"],
    faq: [
      ["Is it only cardio?", "Mostly. There's a short core finisher at the end of each class."],
      ["Can I just do Engine?", "It's included with every membership, not sold on its own."],
    ],
  },
  {
    slug: "teens",
    name: "Teens",
    kg: 12,
    tag: "Ages 12–17 · 45 min",
    photo: p.gallery[1],
    line: "Movement quality first, then strength, in a fun group.",
    lead: "Twice a week after school, our teen classes teach good movement, safe lifting with light loads, and games that build speed and coordination. A parent or guardian signs the health form.",
    wod: { name: "Relay Day", type: "Team game", parts: ["Bear crawl relay", "Med-ball throws", "Light kettlebell swings", "Sprint finish"] },
    week: [["Mon", "4:30 pm"], ["Wed", "4:30 pm"]],
    for: ["School athletes", "Teens new to training", "Kids who'd rather play than run laps"],
    faq: [
      ["Is lifting safe for teenagers?", "Yes, with good coaching and appropriate loads. We teach technique long before weight."],
      ["How much is it?", "₹3,500 a month for two classes a week."],
    ],
  },
];

export const plans = [
  { n: "Drop-in", pr: "₹800", per: "one class", f: ["For visitors from another box", "Bring a recent workout log"], kg: 8 },
  { n: "3× week", pr: "₹5,500", per: "a month", f: ["Any 12 classes a month", "Engine & community workout"], kg: 16 },
  { n: "Unlimited", pr: "₹7,500", per: "a month", f: ["Every class, every day", "Olympic lifting blocks included", "Open gym Saturdays"], kg: 24, hot: true },
];

export const board: [string, string, string][] = [
  ["Priya K", "Back squat", "92 kg"],
  ["Arvind S", "Clean & jerk", "105 kg"],
  ["Sam T", "2 km row", "7:12"],
  ["Divya M", "Strict pull-ups", "11"],
  ["Rehan B", "Snatch", "78 kg"],
  ["Tanvi R", "Deadlift", "140 kg"],
];

export const times: [string, string][] = [["Mon – Fri", "6:00 · 7:00 · 8:00 · 18:00 · 19:00 · 20:00"], ["Saturday", "8:00 partner WOD · 10:00 open gym"], ["Sunday", "9:00 community workout, all levels"]];

export const team = [
  { n: "Nikhil Prasad", r: "Head coach · programming", photo: p.team[1] },
  { n: "Tanvi Reddy", r: "Coach · gymnastics & teens", photo: p.team[2] },
  { n: "Sameer Joshi", r: "Coach · Olympic lifting", photo: p.team[0] },
];

export const faq: Record<string, [string, string][]> = {
  "Starting out": [
    ["I'm not fit. Can I still join?", "Yes. Everyone starts with the On-ramp, and every workout scales to where you are."],
    ["Is the first class free?", "Yes. Book a free class and a coach will take you through a short, scaled workout and show you around."],
    ["What should I bring?", "Water, a towel and flat trainers. We have chalk, belts and every bit of equipment."],
  ],
  "Membership": [
    ["How much is membership?", "3× week is ₹5,500 a month and Unlimited is ₹7,500 a month. The On-ramp is ₹6,000 and drop-ins are ₹800."],
    ["Can I pause my membership?", "Yes, for up to 30 days a year with a week's notice, for travel or injury."],
    ["How do I cancel?", "Give 30 days' notice on monthly plans. There are no long-term contracts."],
  ],
  "In class": [
    ["Do I need to book classes?", "Yes, in our app, up to 4 hours before. Late cancellations and no-shows use up a class."],
    ["What if I have an injury?", "Tell your coach before class. We'll scale or swap movements, and may ask for your physio's advice."],
  ],
};
