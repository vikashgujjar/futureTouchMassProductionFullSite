import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Knockout Boxing Club: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("gym-05");
export const to = sitePaths("gym-05");

export const info: SiteInfo = {
  business: "Knockout Boxing Club",
  legalName: "Knockout Boxing Club",
  industry: "gyms-fitness",
  address: "Behind St. Andrew's Church, Hill Road, Bandra West, Mumbai 400050",
  city: "Mumbai",
  phone: "+91 22 2640 1994",
  email: "corner@knockoutboxing.in",
  hours: [["Monday – Saturday", "6 am – 9:30 pm"], ["Open gym", "10 am – 5 pm"], ["Sunday", "Closed. Rest is training too."]],
  updated: "1 December 2026",
  deposit: "Monthly memberships are paid in advance. Boxing 101 is paid in full before the first class; pad-work sessions are paid when booked.",
};

export const links = [
  { label: "Classes", href: to.services, key: "services" },
  { label: "The club", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "First round free", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  price: string;
  combo: number[];
  contact: string;
  photo: PhotoData;
  line: string;
  lead: string;
  rounds: [string, string][];
  learn: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "boxing-101", name: "Boxing 101", price: "₹6,000 · 6 weeks", combo: [1, 2], contact: "No contact", photo: p.tall,
    line: "Stance, guard, jab-cross. A 6-week course for absolute beginners.",
    lead: "Twelve classes over six weeks, starting with how to stand and how to make a fist. By the end you'll throw clean combinations on the bag and the pads, move your feet, and defend yourself properly. Nobody gets hit in Boxing 101.",
    rounds: [["Weeks 1–2", "Stance, guard, footwork, the jab"], ["Weeks 3–4", "The cross, hooks, slipping and blocking"], ["Week 5", "Combinations on bag and pads"], ["Week 6", "Putting it together, and what's next"]],
    learn: ["How to wrap your hands", "Stance and footwork", "Jab, cross, hooks and uppercuts", "Blocking, slipping and rolling", "Combinations on the pads", "Skipping like a boxer"],
    faq: [["I've never boxed. Is that okay?", "That's exactly who it's for. Most of the class has never thrown a punch."], ["What happens after six weeks?", "Most people move to Fight Fit or the women's programme. Some, eventually, to the Amateur Squad."]],
  },
  {
    slug: "fight-fit", name: "Fight Fit", price: "₹4,500 / month", combo: [1, 2, 3, 2], contact: "No contact", photo: p.s.hiit,
    line: "Rounds of bag, skipping and conditioning. No contact.",
    lead: "Train like a boxer without getting punched. Every class is built in three-minute rounds: skipping, heavy bags, pads with a partner, and conditioning circuits, with one-minute rests between. It's the hardest hour of cardio in Bandra.",
    rounds: [["Rounds 1–3", "Skipping and shadow boxing"], ["Rounds 4–8", "Heavy bag combinations"], ["Rounds 9–11", "Partner pad work"], ["Rounds 12–14", "Conditioning finisher"]],
    learn: ["Combinations at speed", "Fitness built in rounds", "Partner pad work", "Core and conditioning", "Footwork and rhythm", "Proper rest between rounds"],
    faq: [["Do I need to have done Boxing 101?", "No, but it helps. Coaches will teach you the basics in your first few classes."], ["Will I spar?", "No. Fight Fit is strictly no contact."]],
  },
  {
    slug: "amateur-squad", name: "Amateur Squad", price: "₹7,500 / month", combo: [1, 1, 2, 3, 6], contact: "Controlled sparring", photo: p.gallery[1],
    line: "Sparring and bout prep for amateur competition.",
    lead: "For boxers who want to compete. Technical sparring, strategy, strength and conditioning, and a coach in your corner on fight night. Entry is by invitation after a trial with Coach Rahul.",
    rounds: [["Technique", "Drills and pad work with a coach"], ["Sparring", "Controlled, matched by weight and level"], ["Strength", "Boxing-specific strength and conditioning"], ["Fight night", "Weigh-in, warm-up and a coach in your corner"]],
    learn: ["Ring craft and strategy", "Matched technical sparring", "Making weight safely", "Fight-night routines", "Video review of bouts", "Corner work and recovery"],
    faq: [["How do I join the squad?", "Train with us for at least three months, then ask Coach Rahul for a trial."], ["Is sparring safe?", "It's controlled, matched by weight and experience, with headguards and mouthguards. Coaches stop any round that isn't."]],
  },
  {
    slug: "womens-boxing", name: "Women's boxing", price: "₹4,500 / month", combo: [1, 2, 5, 2], contact: "Optional light sparring", photo: p.gallery[0],
    line: "Women-only classes with Coach Fatima, three evenings a week.",
    lead: "Fatima's classes are women-only, from total beginners to women who want to spar. Technique first, then bag and pad work, conditioning, and, for those who want it, light technical sparring with partners of the same level.",
    rounds: [["Warm-up", "Skipping and mobility"], ["Technique", "Combinations and defence"], ["Bag & pads", "Rounds with a partner"], ["Finisher", "Core and conditioning"]],
    learn: ["Technique from the ground up", "Confidence and self-defence basics", "Bag and pad combinations", "Fitness in rounds", "Light sparring, if you choose", "A community of women who box"],
    faq: [["Do I have to spar?", "No. Sparring is always optional and only with partners at your level."], ["When are classes?", "Monday, Wednesday and Friday at 7 pm."]],
  },
  {
    slug: "pad-work-1-1", name: "1:1 pad work", price: "₹1,200 / session", combo: [1, 2, 3, 4, 5, 6], contact: "Pads only", photo: p.gallery[5],
    line: "Forty-five minutes on the pads with a coach, at your pace.",
    lead: "Nothing improves your boxing faster than a coach holding pads for you. A 1:1 session is 45 minutes of focused pad work, built around exactly what you need to fix, from your first jab to your fight-night game plan.",
    rounds: [["Round 1–2", "Warm-up and shadow boxing"], ["Rounds 3–8", "Pad work on your weak points"], ["Rounds 9–10", "Defence: slip, roll, counter"], ["Cool-down", "Notes for your next session"]],
    learn: ["Fix one thing at a time", "Speed and accuracy", "Defence and counters", "Fight-night game plans", "Footwork drills", "Personal homework"],
    faq: [["Can I book a coach of my choice?", "Yes, subject to their schedule."], ["Can two people share a session?", "Yes, as a semi-private session for ₹1,800."]],
  },
];

/** Punch numbers, the way coaches call combinations. */
export const punches: [number, string][] = [[1, "Jab"], [2, "Cross"], [3, "Lead hook"], [4, "Rear hook"], [5, "Lead uppercut"], [6, "Rear uppercut"]];

export const plans = [
  { n: "Day pass", pr: "₹500", per: "one session", f: ["Any class or open gym", "Gloves provided"], score: [10, 9, 8] },
  { n: "Monthly", pr: "₹4,500", per: "per month", f: ["Unlimited classes", "Open gym", "Women's programme"], score: [10, 10, 9], hot: true },
  { n: "Fight team", pr: "₹7,500", per: "per month", f: ["Everything in Monthly", "Sparring and pad work", "Corner on fight night"], score: [10, 10, 10] },
];

export const schedule: [string, string, string][] = [
  ["6:00 am", "Fundamentals", "Your bad habits"],
  ["7:30 am", "Bag & pads", "Your excuses"],
  ["6:30 pm", "Technical sparring", "Your comfort zone"],
  ["8:00 pm", "Fight conditioning", "Your limits"],
];

export const rules = ["Respect the coach, respect your partner", "Wraps on before you touch a bag", "No ego in sparring, ever", "Mouthguard in the ring, no exceptions", "Wipe the gloves, wipe the mat", "Leave it all in the gym"];

export const team = [
  { n: "\"Iron\" Rahul Shetty", r: "Head coach · former national-level boxer", photo: p.team[0] },
  { n: "Fatima \"Flash\" Khan", r: "Head of women's boxing", photo: p.gallery[0] },
  { n: "Joseph D'Souza", r: "Founder · coaching since 1994", photo: p.team[1] },
];

export const faq: Record<string, [string, string][]> = {
  "Before your first round": [
    ["Do I need any experience?", "No. Start with Boxing 101 or any Fight Fit class. Your first round is free."],
    ["What do I need to bring?", "Gym clothes, trainers and water. Gloves and wraps are provided for your first sessions."],
    ["Will I get hit?", "Not unless you choose to spar, which is only in the Amateur Squad or optional light sparring in the women's programme."],
  ],
  "Membership": [
    ["Can I freeze my membership?", "Yes, for up to 30 days a year for travel or injury."],
    ["Do you have showers?", "Yes, and lockers. Bring a padlock."],
  ],
  "Kids & safety": [
    ["Do you train kids?", "Yes, from age 10, in Saturday-morning junior classes with a parent's consent."],
    ["How do you keep sparring safe?", "Matched partners, headguards and mouthguards, and a coach watching every round."],
  ],
};
