import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Core Pilates Studio: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("gym-06");
export const to = sitePaths("gym-06");

export const info: SiteInfo = {
  business: "Core Pilates Studio",
  legalName: "Core Pilates Studio",
  industry: "gyms-fitness",
  address: "14th Road, Khar West, Mumbai 400052",
  city: "Mumbai",
  phone: "+91 98209 98877",
  email: "studio@corepilates.in",
  hours: [["Weekdays", "7 am – 8 pm"], ["Saturday", "8 am – 1 pm"], ["Sunday", "Privates by appointment"]],
  updated: "1 December 2026",
  deposit: "Class packs are paid in advance: the Intro Trio is valid for 21 days, the Ten Pack for 60 days and Unlimited for 30 days. Reformer classes can be cancelled for a full credit up to 12 hours before.",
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
  spring: string;
  springName: string;
  size: string;
  photo: PhotoData;
  line: string;
  lead: string;
  focus: [string, string][];
  flow: [string, string][];
  for: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "reformer", name: "Reformer", spring: "#5b8def", springName: "Blue · medium", size: "Classes of six", photo: p.gallery[0],
    line: "Spring-loaded resistance for long, lean strength.",
    lead: "The reformer is a sliding carriage held back by springs. Push or pull against them and every muscle works through its whole range, with the springs supporting you as much as challenging you. With six reformers in the room, every set-up gets checked.",
    focus: [["Core", "Deep abdominals with every movement"], ["Legs & glutes", "Footwork, lunges and bridges"], ["Arms & back", "Straps, rowing and pulling"], ["Control", "Slow, precise, never rushed"]],
    flow: [["Footwork", "Warm up the legs on the footbar."], ["Core series", "Abdominal work with the straps."], ["Standing", "Balance and leg work on the carriage."], ["Stretch", "Long stretches to finish."]],
    for: ["Building strength without heavy weights", "Better posture", "Toning legs, glutes and core", "People who like a bit of challenge"],
    faq: [["Do I need to have done mat Pilates first?", "No. The Intro Trio teaches you the reformer's set-up, springs and breath."], ["Will it be hard?", "As hard as you want. Changing a spring makes any exercise easier or harder."]],
  },
  {
    slug: "mat", name: "Mat", spring: "#4fae7b", springName: "Green · bodyweight", size: "Classes of ten", photo: p.s.yoga,
    line: "Classical sequence. Just you, gravity and breath.",
    lead: "Mat Pilates is where the method began: a set sequence of exercises on the floor, using only your body weight, small props and your breath. It builds a strong, steady centre that makes the reformer, and everyday life, easier.",
    focus: [["Breath", "Lateral breathing with every movement"], ["Core", "The classical hundred, roll-ups and more"], ["Spine", "Articulating one vertebra at a time"], ["Balance", "Strength on both sides"]],
    flow: [["Breathe", "Find your breath and your centre."], ["Warm", "The hundred and roll-ups."], ["Sequence", "The classical mat order."], ["Release", "Spine stretches and rest."]],
    for: ["Beginners", "Building a strong centre", "Back care", "Anyone who wants to practise at home too"],
    faq: [["Is mat easier than reformer?", "Not always. Without springs to help, some exercises are harder."], ["What props do you use?", "Small balls, bands, rings and blocks, all provided."]],
  },
  {
    slug: "tower-barre", name: "Tower & barre", spring: "#f2c84b", springName: "Yellow · light", size: "Classes of six", photo: p.s.coaching,
    line: "Precision work for posture and the deep core.",
    lead: "The tower is a frame of springs and bars fixed to the wall; the barre adds standing work borrowed from ballet. Together they focus on small, precise movements for posture, shoulders, hips and the deep core muscles that hold everything up.",
    focus: [["Posture", "Shoulders down, spine long"], ["Deep core", "Small, precise movements"], ["Hips", "Mobility and strength"], ["Standing balance", "Barre work for ankles and legs"]],
    flow: [["Barre warm-up", "Standing balance and calf work."], ["Tower springs", "Arms and back against light springs."], ["Mat on the tower", "Supported roll-downs and leg springs."], ["Stretch", "Long, supported stretches."]],
    for: ["Desk workers", "Shoulder and neck tension", "Dancers and runners", "Anyone fixing their posture"],
    faq: [["Is barre like a dance class?", "Only a little. There's no choreography, just standing strength and balance."], ["Can I do it with a bad back?", "Usually yes; tell your instructor first so they can adapt it."]],
  },
  {
    slug: "pre-post-natal", name: "Pre- & post-natal", spring: "#e9a6b4", springName: "Pink · gentle", size: "Classes of four", photo: p.tall,
    line: "Reformer sessions for pregnancy and after, with Meher.",
    lead: "Meher runs dedicated reformer sessions for pregnancy and for after birth on Tuesdays and Fridays. Every exercise is adapted for your trimester or recovery, with careful pelvic-floor and breathing work, and only four people in the room.",
    focus: [["Pelvic floor", "Gentle, guided strengthening"], ["Breath", "For calm, and for labour"], ["Back care", "Easing aches as your body changes"], ["Recovery", "Rebuilding the core after birth"]],
    flow: [["Check in", "How you're feeling this week."], ["Breathe", "Pelvic-floor and breathing work."], ["Move", "Adapted reformer exercises."], ["Rest", "Supported stretches."]],
    for: ["From 14 weeks, with your doctor's clearance", "After birth, once your doctor clears you", "Diastasis recti recovery, with medical guidance", "Easing back and hip aches"],
    faq: [["Is it safe during pregnancy?", "Yes, with clearance from your doctor. Every exercise is adapted for your stage."], ["How soon after birth can I come?", "Usually six to eight weeks after birth, or later after a C-section, once your doctor clears you."]],
  },
  {
    slug: "private-1-1", name: "Private 1:1", spring: "#e0564a", springName: "Red · as needed", size: "Just you", photo: p.about,
    line: "A session built around your body, injury or goal.",
    lead: "A private session is a full studio and an instructor to yourself. It's the best way to start if you're recovering from an injury or surgery, have a specific goal, or simply want to learn faster than in a group.",
    focus: [["Assessment", "Posture and movement, first session"], ["Rehab", "Alongside your physiotherapist's plan"], ["Technique", "Faster learning, one to one"], ["Any equipment", "Reformer, tower, chair and mat"]],
    flow: [["Assess", "How you stand, move and breathe."], ["Plan", "Agree goals and what to avoid."], ["Practise", "Equipment chosen for you."], ["Homework", "A few exercises for home."]],
    for: ["Injury and surgery recovery", "Total beginners who want confidence", "Specific goals", "Busy schedules"],
    faq: [["Do you work with physiotherapists?", "Yes. Share your physio's plan and we'll work alongside it."], ["Can two people share a private?", "Yes, as a duet session."]],
  },
];

export const packs = [
  { n: "Intro trio", pr: "₹2,999", d: "3 reformer classes · 21 days", f: ["Posture assessment", "Grip socks included"], spring: "#4fae7b" },
  { n: "Ten pack", pr: "₹11,500", d: "10 classes · 60 days", f: ["Any class type", "Bring-a-friend pass"], spring: "#5b8def", hot: true },
  { n: "Unlimited", pr: "₹14,900", d: "Every class · 30 days", f: ["Priority booking", "Monthly 1:1 check-in"], spring: "#e0564a" },
];

export const changes: [string, string][] = [
  ["Posture", "Longer through the spine and softer through the shoulders, usually within six weeks."],
  ["Core strength", "Deep abdominal and pelvic-floor work that supports everything else you do."],
  ["Mobility", "Hips and hamstrings that move freely, without forcing a stretch."],
  ["Recovery", "Low-impact strength that's kind to joints, backs and post-natal bodies."],
];

export const words: [string, string][] = [
  ["After two kids my back finally stopped aching. The six-person classes mean someone is always checking my form.", "Meghna, member for 1 year"],
  ["I came for rehab after a knee surgery and stayed because it's the calmest hour of my week.", "Rohan, member for 8 months"],
];

export const team = [
  { n: "Meher Kapoor", r: "Founder · reformer & pre-/post-natal", photo: p.team[1] },
  { n: "Aarav Sinha", r: "Tower, barre & privates", photo: p.team[0] },
];

export const faq: Record<string, [string, string][]> = {
  "Getting started": [
    ["I've never done Pilates. Where do I start?", "The Intro Trio: three reformer classes where we teach set-up, springs and breath before you join regular classes."],
    ["What should I wear?", "Fitted clothing and grip socks (we sell them at the desk for ₹450)."],
    ["How big are classes?", "Six on the reformer and tower, ten on the mat, four in pre- and post-natal."],
  ],
  "Bookings": [
    ["What's your cancellation policy?", "Cancel up to 12 hours before a reformer, tower or pre-natal class, or 4 hours before mat, for a full credit back to your pack."],
    ["Can I share my pack?", "Packs are personal, but the Ten Pack includes a bring-a-friend pass."],
  ],
  "Health": [
    ["Is it safe during pregnancy?", "Yes, with clearance from your doctor. Meher runs dedicated pre- and post-natal reformer sessions on Tuesdays and Fridays."],
    ["I have a back injury. Can I join?", "Often yes, starting with a private session so we can see what's right for you. Bring any advice from your doctor or physio."],
  ],
};
