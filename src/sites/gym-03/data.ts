import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Pulse HIIT Studio: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("gym-03");
export const to = sitePaths("gym-03");

export const info: SiteInfo = {
  business: "Pulse HIIT Studio",
  legalName: "Pulse HIIT Studio",
  industry: "gyms-fitness",
  address: "Level 2, Cyber City, DLF Phase 2, Gurugram 122002",
  city: "Gurugram",
  phone: "+91 97112 23344",
  email: "hello@pulsehiit.in",
  hours: [["Weekdays", "6 am – 9:30 pm"], ["Saturday", "8 am – 1 pm"], ["Sunday", "Closed for recovery"]],
  updated: "1 December 2026",
  deposit: "Class packs and memberships are paid in advance. Packs are valid for 45 days (Spark) or 90 days (Charge); Unlimited is billed monthly.",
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
  zone: number;
  dur: string;
  work: number;
  rest: number;
  rounds: number;
  photo: PhotoData;
  line: string;
  lead: string;
  blocks: [string, string, number][];
  kit: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "inferno", name: "Inferno", zone: 5, dur: "45 min", work: 60, rest: 30, rounds: 12, photo: p.s.cardio,
    line: "Treadmill sprints and floor intervals, back to back.",
    lead: "Half the room is on treadmills, half is on the floor, and every block you swap. Sprints, inclines and hill walks on the belt; dumbbells, burpees and jumps on the floor. Our hardest class, and the one with the loudest playlist.",
    blocks: [["Warm-up", "Easy jog + mobility", 2], ["Block 1", "Sprint intervals / floor strength", 5], ["Block 2", "Incline climbs / plyometrics", 5], ["Block 3", "Mixed sprints / core", 4], ["Cool-down", "Walk + stretch", 1]],
    kit: ["Treadmills with incline", "Dumbbells and steps", "Heart-rate screen on the wall", "Towel service"],
    faq: [["Do I have to sprint?", "No. Every interval has a jog, power-walk or incline-walk option. Coaches call them out live."], ["How hard is it really?", "It peaks in zone 5, the top of your heart-rate range, but only for short bursts. Most people take two or three classes to find their pace."]],
  },
  {
    slug: "tabata-tornado", name: "Tabata Tornado", zone: 4, dur: "40 min", work: 20, rest: 10, rounds: 8, photo: p.s.hiit,
    line: "20 on, 10 off. Eight rounds. Every station.",
    lead: "Tabata is four minutes that feel like forty: twenty seconds as hard as you can, ten seconds of rest, eight times over. We run it station to station around the room, so every four minutes the move changes and so does the muscle.",
    blocks: [["Warm-up", "Dynamic movement", 2], ["Tabata 1–3", "Lower body stations", 4], ["Tabata 4–6", "Upper body stations", 4], ["Tabata 7–8", "Full body finisher", 4], ["Cool-down", "Stretch", 1]],
    kit: ["20 stations round the room", "Kettlebells, slam balls, steps", "Interval timer on every wall", "Towel service"],
    faq: [["What's one Tabata?", "Eight rounds of 20 seconds' work and 10 seconds' rest: four minutes in total."], ["Is it good for beginners?", "Yes, with the easier options. The work is short, so you can push hard and recover."]],
  },
  {
    slug: "bootcamp", name: "Bootcamp", zone: 4, dur: "50 min", work: 45, rest: 15, rounds: 10, photo: p.s.boxing,
    line: "Kettlebells, sleds and team challenges.",
    lead: "Bootcamp is strength and sweat together. Kettlebell swings, sled pushes and carries, then team challenges where your group races the clock or the other team. It's the class where people make friends.",
    blocks: [["Warm-up", "Partner drills", 2], ["Strength", "Kettlebells and carries", 4], ["Sleds", "Push, pull, drag", 3], ["Team", "Relay challenge", 4], ["Cool-down", "Stretch", 1]],
    kit: ["Kettlebells 8 to 32 kg", "Sled track", "Battle ropes", "Team bibs"],
    faq: [["Do I need to know kettlebells?", "No. The coach teaches the swing and the goblet squat in the warm-up."], ["Is the team part competitive?", "A little. Mostly it's fun and noisy."]],
  },
  {
    slug: "core-shred", name: "Core Shred", zone: 3, dur: "30 min", work: 40, rest: 20, rounds: 9, photo: p.s.strength,
    line: "Abs, obliques and posture in 30 minutes.",
    lead: "Thirty minutes for the middle of your body: abs, obliques, lower back and glutes. Planks, carries, anti-rotation and slow, controlled work that improves posture and makes every other class feel easier.",
    blocks: [["Activate", "Breathing + bracing", 1], ["Front", "Plank and hollow work", 3], ["Sides", "Obliques and anti-rotation", 3], ["Back", "Glutes and lower back", 2], ["Release", "Stretch", 1]],
    kit: ["Mats and sliders", "Light dumbbells", "Cable machines", "Short enough for a lunch break"],
    faq: [["Will it give me a six-pack?", "Core Shred makes your core stronger. Whether it shows depends mostly on nutrition, not crunches."], ["Can I do it after another class?", "Yes, many members stack it after Inferno or Bootcamp."]],
  },
  {
    slug: "low-impact-burn", name: "Low-Impact Burn", zone: 2, dur: "45 min", work: 50, rest: 10, rounds: 10, photo: p.s.yoga,
    line: "Joint-friendly, still sweaty.",
    lead: "No jumping, no sprinting, and still a proper workout. Low-Impact Burn uses steady strength circuits, steps and controlled tempo to raise your heart rate without pounding your knees, back or ankles.",
    blocks: [["Warm-up", "Mobility flow", 2], ["Circuit 1", "Lower body, no jumps", 3], ["Circuit 2", "Upper body + steps", 3], ["Circuit 3", "Full body tempo", 3], ["Cool-down", "Foam roll", 1]],
    kit: ["Steps and light weights", "Bands", "Mats", "Foam rollers"],
    faq: [["Is it for older people only?", "No. It's for anyone who wants to protect their joints, after an injury, during a busy week, or always."], ["Will I sweat?", "Yes. Low impact doesn't mean low effort."]],
  },
];

/** Heart-rate zones, 1 to 5. */
export const zones: [string, string, string][] = [
  ["Zone 1", "Warm-up", "#4aa3ff"],
  ["Zone 2", "Fat burn", "#2fcf7a"],
  ["Zone 3", "Endurance", "#ffd21f"],
  ["Zone 4", "Threshold", "#ff8a1f"],
  ["Zone 5", "All out", "#ff2f6d"],
];

export const packs = [
  { n: "Spark", c: "4 classes", pr: "₹2,400", per: "45 days", color: "#4aa3ff" },
  { n: "Charge", c: "12 classes", pr: "₹5,900", per: "90 days", color: "#ff2f6d", hot: true },
  { n: "Unlimited", c: "Every class", pr: "₹7,900", per: "per month", color: "#ffd21f" },
];

export const week: [string, string, string][] = [
  ["Mon", "Tabata Tornado", "6:30 · 19:00"],
  ["Tue", "Bootcamp", "7:00 · 19:30"],
  ["Wed", "Inferno", "6:30 · 20:00"],
  ["Thu", "Core Shred + Low-Impact Burn", "7:00 · 19:00"],
  ["Fri", "Inferno", "6:30 · 18:30"],
  ["Sat", "Bootcamp party", "9:00 · 11:00"],
];

export const team = [
  { n: "Aryan Malhotra", r: "Head coach · Inferno", photo: p.team[0] },
  { n: "Dev Chauhan", r: "Bootcamp & Tabata", photo: p.team[1] },
  { n: "Nikhil Batra", r: "Core Shred & Low-Impact", photo: p.team[2] },
];

export const faq: Record<string, [string, string][]> = {
  "First class": [
    ["Is HIIT okay for beginners?", "Yes. Every move has an easier option, and coaches call them out live. You set the intensity; the playlist does the rest."],
    ["What should I bring?", "Trainers, a towel and water. We have lockers, showers and a towel service if you forget."],
    ["Is the first class really free?", "Yes. Book any class as your free trial; no card needed."],
  ],
  "Bookings": [
    ["How do I cancel a booking?", "Free cancellation up to 4 hours before class. Later than that, the credit is used."],
    ["How many people are in a class?", "Up to 20, one per station."],
  ],
  "Heart rate": [
    ["What are the zones on the screen?", "Five heart-rate zones, from easy warm-up to all-out. Wear a chest strap and see your own zone live on the wall."],
    ["Do I need a heart-rate strap?", "No. We lend them free, or you can train without one."],
  ],
};
