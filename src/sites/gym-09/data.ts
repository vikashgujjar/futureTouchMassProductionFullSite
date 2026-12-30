import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Coach Arjun Rao: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("gym-09");
export const to = sitePaths("gym-09");

export const info: SiteInfo = {
  business: "Coach Arjun Rao",
  legalName: "Arjun Rao Coaching",
  industry: "gyms-fitness",
  address: "2nd Avenue, Anna Nagar, Chennai 600040 (in-person sessions only)",
  city: "Chennai",
  phone: "+91 98410 52277",
  email: "coach@arjunrao.fit",
  hours: [["Check-ins", "Every Sunday, in the app"], ["Replies", "Within 24 hours, Mon – Sat"], ["In person", "Weekdays 6 – 10 am, Anna Nagar"]],
  updated: "1 December 2026",
  deposit: "Coaching is billed monthly in advance, with a minimum of three months. Online coaching is ₹9,000 a month and hybrid coaching is ₹18,000 a month.",
};

export const links = [
  { label: "Coaching & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  format: string;
  price: string;
  photo: PhotoData;
  line: string;
  lead: string;
  curve: number[];
  marks: [number, string][];
  week: [string, string][];
  for: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "online-coaching",
    name: "Online coaching",
    short: "Online",
    format: "Anywhere · app-based",
    price: "₹9,000 / month",
    photo: p.s.strength,
    line: "Training and nutrition built around your calendar, adjusted every week.",
    lead: "Your training plan lands in the app, built for your equipment and your week. You send form videos and a Sunday check-in; I reply with voice notes and adjust the next week. Most clients are busy professionals who've restarted too many times.",
    curve: [10, 16, 20, 30, 34, 44, 50, 58, 64, 72, 78, 86],
    marks: [[3, "Energy up"], [8, "Visible change"], [12, "Habits stick"]],
    week: [["Mon", "Strength A, 45 min"], ["Wed", "Strength B, 45 min"], ["Fri", "Full body, 40 min"], ["Daily", "Steps + protein target"], ["Sun", "Check-in & next week's plan"]],
    for: ["Busy professionals", "Home or full-gym training", "People who've tried everything"],
    faq: [
      ["How much time do I need?", "Three 45-minute sessions a week is the usual start. We build around what you actually have."],
      ["What app do you use?", "A coaching app on iOS and Android; you'll get an invite after your discovery call."],
    ],
  },
  {
    slug: "hybrid-coaching",
    name: "Hybrid coaching",
    short: "Hybrid",
    format: "Chennai · 2× in person a week",
    price: "₹18,000 / month",
    photo: p.s.coaching,
    line: "Everything in online coaching, plus two sessions a week with me in Anna Nagar.",
    lead: "For clients in Chennai who want hands-on coaching. Two in-person sessions a week on weekday mornings, where we work on technique and the heavy lifts, plus everything in online coaching for the rest of the week.",
    curve: [10, 18, 26, 34, 42, 50, 58, 64, 72, 80, 86, 92],
    marks: [[2, "Technique set"], [6, "First PRs"], [12, "Lifting alone"]],
    week: [["Tue", "In person, 60 min"], ["Thu", "In person, 60 min"], ["Sat", "Solo session from the app"], ["Daily", "Nutrition habits"], ["Sun", "Check-in"]],
    for: ["Beginners nervous about the weights room", "Anyone wanting hands-on form work", "Clients in Chennai"],
    faq: [
      ["Where are in-person sessions?", "At a private training gym on 2nd Avenue, Anna Nagar; access is included."],
      ["Can I switch to online later?", "Yes, with a month's notice, once your minimum three months are done."],
    ],
  },
  {
    slug: "fat-loss",
    name: "Fat loss, for good",
    short: "Fat loss",
    format: "Online or hybrid",
    price: "From ₹9,000 / month",
    photo: p.tall,
    line: "No crash diets: a flexible framework and habits that survive birthdays and biryani.",
    lead: "A slow, steady fat-loss phase with strength training to keep your muscle, a daily step target and a nutrition framework built on the foods you already eat. Then a maintenance phase, so the weight stays off.",
    curve: [90, 86, 82, 79, 76, 72, 70, 67, 64, 62, 60, 58],
    marks: [[4, "Clothes fit better"], [8, "Visible change"], [12, "Maintenance plan"]],
    week: [["3×", "Strength sessions"], ["Daily", "Step target"], ["Daily", "Protein & plate guide"], ["Weekly", "Photos & measurements"], ["Monthly", "Diet break if needed"]],
    for: ["People tired of restarting every January", "Anyone who hates meal plans", "Food lovers"],
    faq: [
      ["Will I get a meal plan?", "No. You get a flexible framework and targets, so you can eat with your family and still make progress."],
      ["How much will I lose?", "I won't promise numbers before I've seen your starting point. Steady, sustainable progress is the goal."],
    ],
  },
  {
    slug: "strength-foundations",
    name: "Strength foundations",
    short: "Strength",
    format: "Online or hybrid",
    price: "From ₹9,000 / month",
    photo: p.gallery[3],
    line: "Learn the big lifts safely and get properly strong, from zero.",
    lead: "Squat, deadlift, bench and pull-up, taught step by step with video feedback on every session. You'll follow a simple progression that adds a little weight each week until lifting feels normal.",
    curve: [8, 14, 22, 28, 36, 42, 50, 56, 62, 70, 76, 84],
    marks: [[4, "Form clicks"], [8, "Bodyweight squat"], [12, "First pull-up"]],
    week: [["Mon", "Squat & press"], ["Wed", "Deadlift & pull"], ["Fri", "Full body"], ["Each set", "Video form check"], ["Sun", "Check-in"]],
    for: ["Complete beginners", "Women new to lifting", "Runners adding strength"],
    faq: [
      ["I've never lifted. Is that okay?", "That's who this is for. We start with bodyweight and an empty bar."],
      ["Do I need a full gym?", "For barbell lifts, yes. A home setup with dumbbells works for the first months."],
    ],
  },
  {
    slug: "travel-proof",
    name: "Travel-proof training",
    short: "Travel",
    format: "Online",
    price: "₹9,000 / month",
    photo: p.gallery[0],
    line: "Hotel-gym and bodyweight versions of every session, for people always on a plane.",
    lead: "Every session comes in three versions: full gym, hotel gym and room-only. Tell me your travel week on Sunday and I'll swap the plan around flights, meetings and room-service menus.",
    curve: [12, 18, 24, 30, 36, 42, 46, 52, 58, 64, 70, 76],
    marks: [[3, "No missed weeks"], [7, "Jet-lag routine"], [12, "Consistent anywhere"]],
    week: [["Travel day", "20-min room session"], ["Hotel", "Hotel-gym version"], ["Home", "Full-gym version"], ["Daily", "Airport food guide"], ["Sun", "Plan the week's trips"]],
    for: ["Consultants and sales teams", "Frequent flyers", "Anyone whose week changes daily"],
    faq: [
      ["What if my hotel has no gym?", "Every session has a room-only version needing nothing but a towel."],
      ["How do you handle time zones?", "Check-ins and replies are asynchronous, so time zones don't matter."],
    ],
  },
];

export const stories = [
  { n: "Kavya, 34", r: "−14 kg in 7 months", q: "I stopped thinking of it as a diet. Arjun made it a lifestyle I actually like.", photo: p.s.strength },
  { n: "Rohan, 41", r: "First pull-up at 41", q: "I travel three weeks a month. The hotel-gym plans were a game changer.", photo: p.s.coaching },
  { n: "Meghna, 28", r: "Deadlift 0 → 110 kg", q: "I came in scared of the weights room. Now it's my favourite place.", photo: p.s.hiit },
];

export const steps: [string, string][] = [
  ["Discovery call", "30 minutes, free, to understand your goals, history, schedule and food preferences."],
  ["Your plan", "Training built for your equipment and time, plus a flexible nutrition framework, not a meal plan."],
  ["Weekly check-ins", "Video form reviews, progress photos and adjustments every Sunday via the app."],
  ["Independence", "The goal is that one day you won't need me. We build the habits to get you there."],
];

export const coach = { n: "Arjun Rao", photo: p.team[0] };

export const faq: Record<string, [string, string][]> = {
  "Before you apply": [
    ["Do I need a gym membership?", "No. Plans work with a full gym, a home setup or just bodyweight and a pair of dumbbells."],
    ["Is there a minimum commitment?", "Three months. Real change takes that long, and it lets us build habits rather than a crash diet."],
    ["How many clients do you take?", "Six new clients a month, so every check-in gets a proper reply."],
  ],
  "Results": [
    ["How fast will I see results?", "Most clients notice energy and strength changes in 3–4 weeks and visible body changes by week 8. I won't promise numbers I can't see yet."],
    ["Are the client stories typical?", "These are examples from clients who stuck with it for months. Everyone's results are different."],
  ],
  "Coaching": [
    ["Do you coach in person?", "Limited in-person slots in Anna Nagar, Chennai, on weekday mornings. Everything else is online."],
    ["How do payments work?", "Monthly in advance by UPI or card. After the first three months, cancel any time with a month's notice."],
  ],
};
