import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Velocity Spin: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("gym-08");
export const to = sitePaths("gym-08");

export const info: SiteInfo = {
  business: "Velocity Spin",
  legalName: "Velocity Spin Studio",
  industry: "gyms-fitness",
  address: "Senapati Bapat Marg, Lower Parel, Mumbai 400013",
  city: "Mumbai",
  phone: "+91 22 4970 5252",
  email: "ride@velocityspin.in",
  hours: [["Mon – Fri", "6:30 am – 9:30 pm"], ["Saturday", "7 am – 1 pm"], ["Sunday", "8 – 11 am"]],
  updated: "1 December 2026",
  deposit: "Rides and memberships are paid when you book. Ride packs expire 90 days after purchase, and unlimited memberships run for 30 days.",
};

export const links = [
  { label: "Rides & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  side: string;
  color: string;
  bpm: string;
  rpm: number;
  load: number;
  mins: number;
  photo: PhotoData;
  line: string;
  lead: string;
  tracks: [string, string, number][];
  for: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "rhythm-45",
    name: "Rhythm 45",
    side: "Pop · House",
    color: "#c6ff3d",
    bpm: "120–130 BPM",
    rpm: 96,
    load: 45,
    mins: 45,
    photo: p.s.cardio,
    line: "Choreography on the bike, all to the beat.",
    lead: "Our signature ride. Forty-five minutes in the dark, riding to the beat: tap-backs, push-ups on the bars and climbs in time with the music. You set your own resistance; the beat sets the pace.",
    tracks: [["Warm-up", "Deep house", 100], ["Rhythm hills", "Pop remix", 124], ["Arms track", "House", 128], ["Sprint", "Dance pop", 132], ["Cool-down", "Lo-fi", 80]],
    for: ["First-timers after their intro ride", "Dancers", "Anyone who loves a playlist"],
    faq: [
      ["Do I have to stay on the beat?", "Try to, but nobody's watching. You can always ride at your own pace."],
      ["Is it hard?", "As hard as you make it: the resistance knob is yours."],
    ],
  },
  {
    slug: "climb",
    name: "Climb",
    side: "Rock · Climbs",
    color: "#ff4f5e",
    bpm: "70–90 RPM",
    rpm: 74,
    load: 80,
    mins: 45,
    photo: p.s.hiit,
    line: "Heavy resistance, slow cadence, big hills.",
    lead: "Long, heavy climbs out of the saddle with rock anthems. Lower cadence, more resistance, more strength in the legs. Vikram calls every gear change.",
    tracks: [["Warm-up", "Classic rock", 96], ["First hill", "Stadium rock", 84], ["Seated climb", "Grunge", 76], ["Summit", "Anthem", 72], ["Descent", "Acoustic", 90]],
    for: ["Riders who want strength", "Cyclists and runners", "Rock fans"],
    faq: [
      ["Is Climb harder than Rhythm?", "It's heavier but slower. Many people find it easier to start with."],
      ["Do my knees need to be strong?", "Set your saddle properly and keep the cadence steady; we'll check your bike before the ride."],
    ],
  },
  {
    slug: "power-intervals",
    name: "Power Intervals",
    side: "Data · Sprints",
    color: "#5cd6ff",
    bpm: "Watts-based",
    rpm: 104,
    load: 65,
    mins: 45,
    photo: p.gallery[0],
    line: "Data-driven sprints with a live leaderboard.",
    lead: "Short, sharp intervals set from your own power numbers, with watts and cadence on your bike screen and an optional leaderboard on the big screen. Your first Power ride includes a 20-minute test so every target is yours.",
    tracks: [["Warm-up", "Electronic", 110], ["4 × 2 min", "Drum & bass", 172], ["Recover", "Downtempo", 90], ["8 × 30 s", "Techno", 140], ["Cool-down", "Ambient", 80]],
    for: ["Riders who love numbers", "Cyclists training for events", "Competitive types"],
    faq: [
      ["Do I have to be on the leaderboard?", "No. Choose a nickname or turn it off on your bike screen."],
      ["What's the 20-minute test?", "A steady, hard effort that sets your training zones. We repeat it every eight weeks."],
    ],
  },
  {
    slug: "theme-night",
    name: "Theme Night",
    side: "Bollywood · Hip-hop",
    color: "#ff5ce1",
    bpm: "Fridays 8 pm",
    rpm: 92,
    load: 50,
    mins: 50,
    photo: p.gallery[2],
    line: "Bollywood, 2000s, techno. Costumes encouraged.",
    lead: "Every Friday at 8 pm, one theme, one playlist and a lot of glow sticks. Bollywood night, 2000s night, techno night; Ishaan announces the theme on Monday.",
    tracks: [["Warm-up", "Bollywood remix", 110], ["Hills", "2000s hip-hop", 96], ["Party sprints", "Bhangra", 136], ["Arms", "Hip-hop", 100], ["Encore", "Bollywood classic", 120]],
    for: ["Groups of friends", "Birthday rides", "Anyone who'd rather party than train"],
    faq: [
      ["Can I book the whole room?", "Yes, for private Theme Nights on Saturdays. Ask us for a quote."],
      ["Do I need a costume?", "No, but you'll be glad you did."],
    ],
  },
  {
    slug: "first-ride",
    name: "First Ride",
    side: "Intro · Free",
    color: "#ffffff",
    bpm: "Free for new riders",
    rpm: 85,
    load: 35,
    mins: 30,
    photo: p.tall,
    line: "Thirty minutes to set up your bike and learn the moves. Free.",
    lead: "Your first ride is on us. Come 15 minutes early: we fit your bike, lend you clip-in shoes, teach you the basic positions, then ride a short, friendly 30-minute class with other first-timers.",
    tracks: [["Bike fit", "—", 0], ["Positions", "Chill house", 90], ["First hill", "Pop", 100], ["First sprint", "Dance", 120], ["Stretch", "Lo-fi", 70]],
    for: ["Anyone new to indoor cycling", "People nervous about keeping up", "Returning riders"],
    faq: [
      ["Is it really free?", "Yes, one free ride per new rider. Shoes, towel and water included."],
      ["Do I need cycling shoes?", "No. We lend clip-in shoes in every size."],
    ],
  },
];

export const prices: [string, string, string][] = [["First ride", "Free", "Shoes & towel included"], ["Single ride", "₹950", "Any ride"], ["10 rides", "₹8,000", "Valid 90 days"], ["Unlimited", "₹9,500", "A month"]];

export const team = [
  { n: "Zubin Mistry", s: "Pop · House", c: "#c6ff3d", photo: p.team[0] },
  { n: "Vikram Nair", s: "Rock · Climbs", c: "#ff4f5e" },
  { n: "Ishaan Kapoor", s: "Bollywood · Hip-hop", c: "#ff5ce1", photo: p.team[2] },
];

export const faq: Record<string, [string, string][]> = {
  "First ride": [
    ["Do I need cycling shoes?", "No. We have clip-in shoes in every size at the front desk, free with every ride."],
    ["Can I keep up?", "You control the resistance on your bike. Ride to the beat, not to anyone else's pace."],
    ["What should I wear?", "Fitted shorts or leggings and a light top. Bring water; towels are on us."],
  ],
  "Booking": [
    ["Can I choose my bike?", "Yes. Pick any free bike when you book, front row for the full experience or the back for a quieter ride."],
    ["What's the cancellation policy?", "Cancel at least 4 hours before your ride to get it back. Late cancellations and no-shows use up the ride."],
    ["Do ride packs expire?", "Yes, 90 days after you buy them."],
  ],
  "In the studio": [
    ["Is it really dark?", "Low light and coloured LEDs, enough to see your bike and the instructor."],
    ["Are there showers?", "Yes, four showers in each changing room, with towels and toiletries."],
  ],
};
