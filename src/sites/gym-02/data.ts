import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Flow Yoga Loft: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("gym-02");
export const to = sitePaths("gym-02");

export const info: SiteInfo = {
  business: "Flow Yoga Loft",
  legalName: "Flow Yoga Loft",
  industry: "gyms-fitness",
  address: "3rd floor, 812 12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560008",
  city: "Bengaluru",
  phone: "+91 80 4112 7788",
  email: "hello@flowyogaloft.in",
  hours: [["Weekdays", "6:30 am – 8:30 pm"], ["Saturday", "8 am – 11:30 am"], ["Sunday", "8:30 am – 10 am"]],
  updated: "1 December 2026",
  deposit: "Drop-in classes are paid when you reserve your mat. Class packs are paid in advance and are valid for 3 months; unlimited memberships are billed monthly.",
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
  pace: number;
  length: string;
  teacher: string;
  photo: PhotoData;
  line: string;
  lead: string;
  feel: [string, string][];
  arc: [string, string][];
  bring: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "hatha-vinyasa", name: "Hatha & Vinyasa", pace: 3, length: "45 – 60 min", teacher: "Meera & Kiara", photo: p.s.yoga,
    line: "Steady, breath-led movement for every level.",
    lead: "Hatha holds each posture long enough to find it; Vinyasa links them on the breath into a flowing sequence. Both are taught at a pace where you can listen to your body, with options to soften or deepen every pose.",
    feel: [["Pace", "Steady to flowing"], ["Heat", "Gentle warmth"], ["Level", "All levels"]],
    arc: [["Arrive", "Settle on the mat and find the breath."], ["Warm", "Sun salutations, slowly building heat."], ["Flow", "Standing and balancing postures on the breath."], ["Rest", "Ten minutes of savasana to finish."]],
    bring: ["Soft, close-fitting clothes", "A water bottle", "An empty-ish stomach"],
    faq: [["Which should I try first?", "Hatha. It's slower, so you'll learn the postures before linking them in Vinyasa."], ["Is Lunch Flow shorter?", "Yes, 45 minutes, designed to fit a lunch break."]],
  },
  {
    slug: "ashtanga", name: "Ashtanga", pace: 4, length: "90 min", teacher: "Kiara", photo: p.tall,
    line: "The Primary Series, led on Tuesdays and Mysore-style on Thursdays.",
    lead: "Ashtanga is a set sequence of postures practised the same way each time, so you can measure your progress by how your body meets it. Tuesday is a led class; Thursday is Mysore style, where you move at your own pace and Kiara adjusts you one to one.",
    feel: [["Pace", "Strong and rhythmic"], ["Heat", "You will sweat"], ["Level", "Some experience helps"]],
    arc: [["Opening", "The opening chant and sun salutations A and B."], ["Standing", "The standing sequence, the same every time."], ["Seated", "Forward bends, twists and hip openers."], ["Closing", "Inversions, then a long rest."]],
    bring: ["A towel", "Water", "Patience with yourself"],
    faq: [["What's Mysore style?", "Everyone practises the sequence at their own pace while the teacher moves around the room giving individual help."], ["Do I need to know the sequence?", "Not for the led class. For Mysore, Kiara will teach you the sequence a few postures at a time."]],
  },
  {
    slug: "yin-sound", name: "Yin & Sound", pace: 1, length: "75 – 90 min", teacher: "Anaya", photo: p.gallery[3],
    line: "Long, supported holds that quieten the nervous system, finished with a sound bath.",
    lead: "Yin works slowly, holding floor postures for three to five minutes with bolsters and blocks so the body can let go. The class closes with singing bowls and gongs while you rest, which is why it is the one people leave the most quietly.",
    feel: [["Pace", "Very slow"], ["Heat", "Cool and calm"], ["Level", "All levels"]],
    arc: [["Settle", "Breathwork lying down, lights low."], ["Hold", "Five or six long floor postures, fully supported."], ["Sound", "Singing bowls and gong while you rest."], ["Return", "Slowly back to sitting, and tea."]],
    bring: ["Warm socks", "A layer for the rest", "Nothing else; we have bolsters"],
    faq: [["Is Yin good if I'm stiff?", "Yes. It's one of the gentlest ways to improve flexibility, because nothing is forced."], ["Is the sound bath loud?", "No. It's soft and enveloping. You can leave earplugs in if you prefer."]],
  },
  {
    slug: "pranayama", name: "Pranayama & meditation", pace: 1, length: "45 min", teacher: "Anaya", photo: p.gallery[1],
    line: "Breathwork and meditation, on Wednesday evenings.",
    lead: "Most of us breathe too fast and too shallow. In pranayama you learn simple techniques to lengthen and steady the breath, then sit for a short guided meditation. No experience needed; you'll be seated on a cushion or a chair.",
    feel: [["Pace", "Still"], ["Heat", "None"], ["Level", "All levels"]],
    arc: [["Sit", "Find a comfortable seat on a cushion or chair."], ["Breathe", "Three or four breathing techniques, one at a time."], ["Sit still", "Fifteen minutes of guided meditation."], ["Share", "A few minutes to ask questions."]],
    bring: ["Loose clothes", "An open mind", "Nothing else"],
    faq: [["Can I sit on a chair?", "Of course. Many people do."], ["I can't stop thinking. Can I still meditate?", "Yes. Noticing your thoughts is the practice. Nobody's mind goes blank."]],
  },
  {
    slug: "prenatal", name: "Prenatal yoga", pace: 2, length: "60 min", teacher: "Meera", photo: p.gallery[2],
    line: "Gentle, supported yoga for each trimester.",
    lead: "Meera adapts every posture for pregnancy, with props, breathing for labour and plenty of time to rest. Classes are small, so she knows how far along each student is and what they need that week.",
    feel: [["Pace", "Gentle"], ["Heat", "Cool"], ["Level", "From 14 weeks, with your doctor's OK"]],
    arc: [["Check in", "How you're feeling this week."], ["Breathe", "Breathing for calm and for labour."], ["Move", "Hips, back and legs, fully supported."], ["Rest", "Side-lying rest with bolsters."]],
    bring: ["Your doctor's go-ahead", "Water", "A snack for after"],
    faq: [["When can I start?", "From 14 weeks, once your doctor says it's fine. You can continue until you feel ready to stop."], ["Can I come after the baby?", "Yes. Once your doctor clears you, usually six to eight weeks after birth, we'll suggest gentle classes to return to."]],
  },
];

export const week: Record<string, [string, string, string, string][]> = {
  Mon: [["6:30", "Hatha Flow", "Meera", "60 min"], ["8:00", "Gentle Yin", "Anaya", "75 min"], ["18:30", "Vinyasa", "Kiara", "60 min"]],
  Tue: [["6:30", "Ashtanga Primary", "Kiara", "90 min"], ["12:30", "Lunch Flow", "Meera", "45 min"], ["19:00", "Restorative", "Anaya", "60 min"]],
  Wed: [["6:30", "Hatha Flow", "Meera", "60 min"], ["18:30", "Pranayama & Meditation", "Anaya", "45 min"], ["19:30", "Vinyasa", "Kiara", "60 min"]],
  Thu: [["6:30", "Ashtanga Mysore", "Kiara", "90 min"], ["8:00", "Prenatal", "Meera", "60 min"], ["19:00", "Yin & Sound", "Anaya", "75 min"]],
  Fri: [["6:30", "Vinyasa", "Kiara", "60 min"], ["18:00", "Slow Flow", "Meera", "60 min"]],
  Sat: [["8:00", "Community Flow", "All teachers", "90 min"], ["10:00", "Beginners' Foundations", "Meera", "75 min"]],
  Sun: [["8:30", "Yin & Sound Bath", "Anaya", "90 min"]],
};

export const packs: [string, string, string][] = [
  ["Drop-in", "₹900", "One class, any class"],
  ["10 classes", "₹7,500", "Valid for 3 months"],
  ["Unlimited", "₹6,000", "Per month, every class"],
];

export const team = [
  { n: "Meera Iyer", r: "Hatha · Prenatal · 500-hour teacher training", photo: p.team[0] },
  { n: "Kiara Sethi", r: "Ashtanga · Vinyasa · Mysore style", photo: p.team[1] },
  { n: "Anaya Rao", r: "Yin · Sound · Meditation", photo: p.team[2] },
];

export const notes: [string, string][] = [
  ["Arrive 10 minutes early", "Time to settle, meet your teacher and mention any injuries."],
  ["Eat light", "A small snack two hours before is plenty."],
  ["Wear what moves", "Soft, close-fitting clothes. We practise barefoot."],
  ["Bring nothing", "Mats, blocks, straps and bolsters are washed and ready."],
];

export const faq: Record<string, [string, string][]> = {
  "Your first class": [
    ["I've never done yoga. Where do I start?", "Saturday's Beginners' Foundations, or any Hatha Flow. Tell your teacher it's your first class."],
    ["What should I bring?", "Nothing. Mats, blocks, straps and bolsters are provided. Arrive ten minutes early; we'll have tea ready."],
    ["I'm not flexible. Is that a problem?", "Not at all. Flexibility is something yoga gives you, not something you need to start."],
  ],
  "Classes & packs": [
    ["How do I reserve a mat?", "Online or by phone. Classes are capped at 14 mats so there's room to move."],
    ["Can I cancel a booking?", "Yes, up to 4 hours before class without losing it from your pack."],
    ["Do class packs expire?", "A 10-class pack is valid for 3 months from your first class."],
  ],
  "Health": [
    ["I have an injury. Can I still come?", "Usually yes. Tell your teacher before class and they'll offer alternatives. For serious injuries, check with your doctor first."],
    ["Is it safe during pregnancy?", "Join our Prenatal class from 14 weeks, once your doctor says it's fine, rather than a regular class."],
  ],
};
