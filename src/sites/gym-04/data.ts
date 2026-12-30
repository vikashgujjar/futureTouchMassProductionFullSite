import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Peak Performance Lab: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("gym-04");
export const to = sitePaths("gym-04");

export const info: SiteInfo = {
  business: "Peak Performance Lab",
  legalName: "Peak Performance Lab",
  industry: "gyms-fitness",
  address: "Gachibowli Stadium Road, Hyderabad 500032",
  city: "Hyderabad",
  phone: "+91 40 4567 2210",
  email: "lab@peakperformancelab.in",
  hours: [["Testing slots", "Mon – Sat, 6 am – 12 noon"], ["Debriefs", "Mon – Fri, 2 pm – 7 pm"], ["Squad days", "By arrangement"]],
  updated: "1 December 2026",
  deposit: "Testing packages are paid in full when you book your slot. A slot can be moved free of charge up to 24 hours before; tests missed without notice are charged at 50%.",
};

export const links = [
  { label: "Tests & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  code: string;
  name: string;
  time: string;
  fill: number;
  tint: string;
  photo: PhotoData;
  line: string;
  lead: string;
  measures: [string, string][];
  protocol: [string, string][];
  prep: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "vo2max", code: "T-01", name: "VO₂max & thresholds", time: "~25 min", fill: 0.82, tint: "#2f6bff", photo: p.s.cardio,
    line: "A metabolic cart on the treadmill or bike measures how much oxygen you can use.",
    lead: "VO₂max is the ceiling of your aerobic engine. You run or ride while the speed or power rises every minute, wearing a mask that analyses every breath, until you choose to stop. We find your VO₂max and both ventilatory thresholds, the two points that set your training zones.",
    measures: [["VO₂max", "ml/kg/min"], ["VT1 & VT2", "heart rate and pace"], ["Max heart rate", "bpm"], ["Running economy", "ml/kg/km"]],
    protocol: [["Warm-up", "10 minutes easy on the treadmill or bike."], ["Ramp", "Speed or power rises every minute."], ["Peak", "You stop when you choose; we stop the belt."], ["Recover", "Cool-down while the data is processed."]],
    prep: ["No hard training for 24 hours", "Light meal 3 hours before", "No caffeine on the day", "Bring your running shoes or cycling shoes"],
    faq: [["Is it dangerous to go to maximum?", "For healthy people, no. We screen you first, a physiologist watches throughout, and you can stop at any moment."], ["Treadmill or bike?", "Whichever matches your sport. Runners and team-sport athletes use the treadmill; cyclists and triathletes the bike."]],
  },
  {
    slug: "lactate-profiling", code: "T-02", name: "Blood lactate profiling", time: "~45 min", fill: 0.64, tint: "#e5484d", photo: p.gallery[3],
    line: "Step tests with a drop of blood between stages to find your real training zones.",
    lead: "Lactate rises slowly as you work harder, then suddenly climbs. Those two turning points, LT1 and LT2, are the most useful numbers in endurance training. You run or ride in 4-minute stages; between each, we take a drop of blood from your earlobe or fingertip.",
    measures: [["LT1", "the aerobic threshold"], ["LT2", "the anaerobic threshold"], ["Training zones", "pace, power and heart rate"], ["Lactate curve", "plotted stage by stage"]],
    protocol: [["Baseline", "A resting blood sample."], ["Stages", "4 minutes each, a little faster every time."], ["Samples", "A drop of blood between stages."], ["Curve", "We plot the curve and mark LT1 and LT2."]],
    prep: ["Easy day before the test", "Normal breakfast 3 hours before", "Well hydrated", "Same shoes you train in"],
    faq: [["Does the blood sample hurt?", "It's a tiny prick on the earlobe or fingertip, about one drop each time."], ["How is it different from VO₂max?", "VO₂max finds your ceiling; lactate tells you where to train below it. Many athletes do both."]],
  },
  {
    slug: "force-plate", code: "T-03", name: "Force-plate & jump analysis", time: "~30 min", fill: 0.5, tint: "#b8d33a", photo: p.tall,
    line: "Countermovement jump, drop jump and asymmetry scores on dual force plates.",
    lead: "Two force plates measure how hard and how fast you push into the ground, left and right separately, a thousand times a second. From a few jumps and a strength pull we can see your power, your reactive strength, and whether one leg is doing more than the other.",
    measures: [["Jump height", "cm"], ["Peak power", "W/kg"], ["Reactive strength index", "drop jump"], ["Left/right balance", "% asymmetry"]],
    protocol: [["Warm-up", "Dynamic warm-up and practice jumps."], ["Jumps", "Countermovement and drop jumps."], ["Pull", "Isometric mid-thigh pull for peak force."], ["Hops", "Single-leg hops for asymmetry."]],
    prep: ["No heavy legs session for 48 hours", "Trainers with a flat sole", "Shorts or tights", "Tell us about any injury"],
    faq: [["Why does asymmetry matter?", "Large differences between legs can affect performance and are linked with injury risk. We track them over time."], ["Is it safe after an injury?", "We adapt the test, or use our return-to-play screen instead."]],
  },
  {
    slug: "body-composition", code: "T-04", name: "Body composition (DEXA)", time: "~15 min", fill: 0.3, tint: "#8a5cf6", photo: p.s.strength,
    line: "Lean mass, fat mass and bone density, region by region.",
    lead: "A DEXA scan measures exactly how much of your body is lean tissue, fat and bone, and where it sits: arms, legs and trunk, left and right. It's the most precise way to see whether training is building muscle, not just changing the number on the scale.",
    measures: [["Lean mass", "kg, by region"], ["Fat mass", "kg and %"], ["Visceral fat", "estimate"], ["Bone density", "compared with your age group"]],
    protocol: [["Check-in", "Height, weight, and remove any metal."], ["Scan", "Lie still for about six minutes."], ["Analysis", "Region-by-region breakdown."], ["Debrief", "We walk you through the numbers."]],
    prep: ["Light meal, no big drinks before", "No metal: zips, underwire, jewellery", "Not suitable during pregnancy", "Same time of day for re-tests"],
    faq: [["Is the radiation safe?", "A DEXA scan uses a very low dose of X-rays, a small fraction of a chest X-ray. It is not suitable during pregnancy."], ["How often should I scan?", "Every 8 to 12 weeks is enough to see real change."]],
  },
  {
    slug: "return-to-play", code: "T-05", name: "Return-to-play screening", time: "~60 min", fill: 0.9, tint: "#ff9f1c", photo: p.s.coaching,
    line: "Strength, jump and movement tests to show when an injured athlete is ready.",
    lead: "Coming back from an injury too early is how injuries come back. Our screen compares the injured side with the healthy one across strength, jumping and hopping, and gives you, your physio and your coach a clear picture of readiness, not a guess.",
    measures: [["Limb symmetry index", "strength and hops"], ["Force-plate jumps", "left vs right"], ["Strength tests", "knee, hip and ankle"], ["Movement quality", "video scored"]],
    protocol: [["History", "Your injury, surgery and rehab so far."], ["Strength", "Left vs right on our dynamometer."], ["Jumps & hops", "Force plates and hop tests."], ["Report", "Shared with your physio and coach, with your permission."]],
    prep: ["Clearance from your physio or surgeon", "Training kit", "Any brace you use", "Your rehab notes if you have them"],
    faq: [["Do I need a referral?", "Not strictly, but we work best alongside your physio or surgeon, and will share results with them if you agree."], ["Can teams book squad screenings?", "Yes. We run squad testing days on request, with a coach dashboard."]],
  },
];

export const results = [
  { n: "Sprinting", m: "100 m personal best", from: "10.62 s", to: "10.41 s", photo: p.gallery[0] },
  { n: "Cycling", m: "Functional threshold power", from: "262 W", to: "301 W", photo: p.gallery[1] },
  { n: "Badminton", m: "Agility T-test", from: "Baseline", to: "−0.6 s", photo: p.gallery[2] },
];

export const packages = [
  { n: "Baseline", pr: "₹6,500", f: ["VO₂max test", "Body composition scan", "45-minute debrief"] },
  { n: "Season prep", pr: "₹18,000", f: ["Everything in Baseline", "Force-plate jump profile", "Lactate profile", "Re-test after 8 weeks"], hot: true },
  { n: "Squad", pr: "On request", f: ["Squad testing days", "Coach dashboard", "Return-to-play screening"] },
];

export const team = [
  { n: "Kartik Rao", r: "Lead exercise physiologist", photo: p.team[1] },
  { n: "Ananya Varma", r: "Strength & conditioning scientist", photo: p.team[2] },
];

export const faq: Record<string, [string, string][]> = {
  "Before your test": [
    ["How should I prepare?", "You'll get a pre-test checklist by email: sleep, food, caffeine and what to wear. In short, rest the day before and arrive fresh."],
    ["Do I need to be an athlete?", "No. Recreational runners, cyclists and gym-goers test with us too. The numbers are useful at any level."],
    ["Is the testing safe?", "Yes. Everyone completes a health questionnaire first, and a physiologist supervises every test."],
  ],
  "Results": [
    ["When do I get my report?", "Within 48 hours: a plain-language report, percentile bands for your sport and a 12-week focus list."],
    ["How often should I re-test?", "Every 8 to 12 weeks, under identical conditions, so changes reflect training rather than noise."],
  ],
  "Teams": [
    ["Do you test whole squads?", "Yes. Squad days run on request, with results on a coach dashboard."],
    ["Can you share results with my coach?", "Yes, with your written permission."],
  ],
};
