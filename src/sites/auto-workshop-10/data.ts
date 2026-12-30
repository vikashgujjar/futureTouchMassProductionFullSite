import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Gearhead Collective: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("auto-workshop-10");
export const to = sitePaths("auto-workshop-10");

export const info: SiteInfo = {
  business: "Gearhead Collective",
  legalName: "Gearhead Collective",
  industry: "car-workshops",
  address: "Unit 9, Kumar Industrial Estate, Baner Road, Pune 411045",
  city: "Pune",
  phone: "+91 98220 41017",
  email: "bay@gearheadcollective.in",
  hours: [["Bays", "Tue – Sun, 10 am – 11 pm"], ["Mechanics on the floor", "4 pm – 11 pm"], ["Closed", "Mondays"]],
  updated: "1 December 2026",
  deposit: "Bay hire is paid when you book, with a 2-hour minimum. Memberships are billed monthly in advance; tool-library items need a refundable ₹2,000 deposit on your first borrow.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Tool = "wrench" | "socket" | "screwdriver" | "torch" | "hammer";

export type Service = {
  slug: string;
  tool: Tool;
  name: string;
  price: string;
  unit: string;
  photo: PhotoData;
  line: string;
  lead: string;
  kit: string[];
  steps: [string, string][];
  rules: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "bay-hire", tool: "wrench", name: "DIY bay hire", price: "₹300", unit: "per hour · 2-hr minimum", photo: p.about,
    line: "A clean, lit bay with a full set of hand tools. Bring the car; we'll have the kettle on.",
    lead: "Six bays, each with a bench, a tool trolley and good light. Book an hour or a whole Saturday, roll your car or bike in, and do the job yourself. If you get stuck, a mechanic is on the floor every evening from 4 pm.",
    kit: ["Bench, vice and tool trolley in every bay", "Full metric and imperial socket sets", "Torque wrenches and breaker bars", "Jacks, axle stands and wheel chocks", "Parts washer and drain pans", "Waste oil and coolant disposal included"],
    steps: [["Book", "Pick a bay and a time online or on the phone."], ["Roll in", "Sign in at the counter and get your trolley."], ["Wrench", "Do the job; ask the floor mechanic if you get stuck."], ["Clean up", "Tools back on the shadow board, bay swept, done."]],
    rules: ["Closed-toe shoes, always", "Axle stands under any raised car", "Tools back on the board before you leave"],
    faq: [["Can I leave my car overnight?", "Members on the Lifer plan can leave a project for up to 3 nights. Day-pass bays must be cleared by closing."], ["Do you sell parts?", "We stock common fluids and consumables. Bring your own parts for anything specific."]],
  },
  {
    slug: "tool-library", tool: "socket", name: "Tool library", price: "Free", unit: "for Wrench & Lifer members", photo: p.gallery[1],
    line: "2,000+ tools you'd never buy for one job, from spring compressors to an engine hoist.",
    lead: "Most special tools are used once every few years. So we bought them once, for everyone. Members borrow from a library of more than 2,000 tools, use the big ones in the garage, and take smaller ones home for a weekend.",
    kit: ["Engine hoist and engine stand", "Spring compressors and bearing pullers", "OBD scanners and multimeters", "Compression and leak-down testers", "Brake bleeding kits", "Timing tool sets for common engines"],
    steps: [["Search", "Ask at the counter or check the list on the wall."], ["Sign out", "Log it against your membership."], ["Use", "In the garage, or at home for small tools."], ["Return", "Back on its outline on the shadow board."]],
    rules: ["Large tools stay in the garage", "Home loans up to 3 days", "Report anything broken, no questions asked"],
    faq: [["What if I break a tool?", "Tell us. Normal wear is on us; damage from misuse is charged at cost."], ["Can day-pass users borrow?", "Day-pass users can use any tool in the garage but can't take tools home."]],
  },
  {
    slug: "guided-wrenching", tool: "screwdriver", name: "Guided wrenching", price: "₹600", unit: "per hour, plus bay", photo: p.team[1],
    line: "Book a mechanic to stand next to you and talk you through the job, step by step.",
    lead: "Not sure where to start? Book one of our floor mechanics for a guided session. They won't take the spanner off you; they'll show you how, explain why, and make sure every bolt is torqued right before you drive out.",
    kit: ["A mechanic beside you for the whole session", "Help planning parts before you arrive", "Torque specs and service data for your vehicle", "A final safety check of the work", "Notes on what to do next time", "Bay and hand tools included in the bay rate"],
    steps: [["Tell us", "What's the car, what's the job, what parts you have."], ["Plan", "We check the job and the parts list with you."], ["Do it", "You wrench; the mechanic guides and checks."], ["Sign off", "A final check before you drive out."]],
    rules: ["Book at least 24 hours ahead", "Bring parts, or ask us to order them", "Brakes and steering always get a final check"],
    faq: [["Will the mechanic just do it for me?", "No. This is about learning. If you'd rather have it done for you, we'll recommend a workshop."], ["What jobs can I learn?", "Oil and filters, brakes, suspension, cooling systems, carburettors, clutches and more."]],
  },
  {
    slug: "welding-fabrication", tool: "torch", name: "Welding & fabrication", price: "₹450", unit: "per hour, after induction", photo: p.hero,
    line: "MIG welder, lathe and a fabrication bench, for rust repair, brackets and custom parts.",
    lead: "Rust in the floor pan, a bracket that doesn't exist any more, a custom exhaust hanger: some jobs need heat. After a short safety induction, members book time on the MIG welder, the lathe and the fabrication bench.",
    kit: ["MIG welder with gas and wire", "Metal lathe and pillar drill", "Angle grinders and cut-off tools", "Sheet-metal bench and folder", "Welding helmets, gloves and jackets", "Fire blankets and extinguishers at every station"],
    steps: [["Induction", "A one-hour safety session before your first booking."], ["Book", "Reserve the welder or lathe by the hour."], ["Build", "Our fabricator is on hand on welding nights."], ["Finish", "Grind, prime and protect before it goes back on."]],
    rules: ["Induction before first use", "Cotton or leather clothing only", "Never weld near fuel lines or tanks"],
    faq: [["I've never welded. Can I start here?", "Yes. Start with our Welding 101 class, then book time on the welder."], ["Can you weld it for me?", "Our fabricator can take small jobs on welding nights. Ask at the counter."]],
  },
  {
    slug: "classes", tool: "hammer", name: "Classes & workshops", price: "₹1,200", unit: "per class · 8 seats", photo: p.s.repair,
    line: "Evening classes on everything from oil changes to carburettor rebuilds.",
    lead: "Small classes, real cars, and an instructor who enjoys questions. Each class runs for about three hours on a weeknight, with eight seats so everyone gets their hands dirty.",
    kit: ["Car basics: fluids, filters and tyres", "Brakes, from pads to bleeding", "Carburettors: strip, clean and tune", "Welding 101", "Reading fault codes with an OBD scanner", "Motorcycle chain and sprocket care"],
    steps: [["Pick", "Choose a class from the board."], ["Book", "Eight seats per class; members book first."], ["Learn", "Three hours, hands on, on real vehicles."], ["Practise", "A free bay hour to try it on your own car."]],
    rules: ["No experience needed", "Overalls and gloves provided", "Members get 20% off every class"],
    faq: [["Do I need my own car for a class?", "No, we use our practice vehicles. You get a free bay hour afterwards to try it on yours."], ["Can I book a private class?", "Yes, for groups of up to four. Ask for a date."]],
  },
];

export const plans = [
  { n: "Lurker", price: "Free", per: "", f: ["Meetup invites", "Monthly zine (PDF)", "Day-pass bay booking"], color: "#8aa29a", holes: 0 },
  { n: "Wrench", price: "₹999", per: "/mo", f: ["Bay time, 4 hrs a month", "Tool library access", "Printed zine", "20% off classes"], color: "#ffcc00", holes: 4, hot: true },
  { n: "Lifer", price: "₹4,999", per: "/mo", f: ["Unlimited bay time", "Lift & welder sessions", "Locker and project storage", "Club jacket + stickers"], color: "#d7261e", holes: 12 },
];

export const events: [string, string, string, string][] = [
  ["SAT", "09 JAN", "Cold-start breakfast run to Lavasa", "Meet 6 am at the garage"],
  ["THU", "14 JAN", "Welding 101 (bring gloves)", "7 pm · 8 seats"],
  ["SUN", "24 JAN", "Swap meet + chai", "10 am – 2 pm · free"],
  ["SAT", "13 FEB", "Track day, circuit announced on sign-up", "₹4,500 · 20 slots"],
];

/** A sample of this Saturday's bay board. */
export const board: { bay: string; slots: [number, number, string][] }[] = [
  { bay: "Bay 1", slots: [[0, 3, "Bullet carb"], [4, 7, "Brake pads"]] },
  { bay: "Bay 2 · lift", slots: [[1, 6, "Gypsy clutch"]] },
  { bay: "Bay 3", slots: [[0, 2, "Oil change"], [3, 5, "Class: basics"], [6, 8, "Open"]] },
  { bay: "Bay 4 · lift", slots: [[2, 8, "Lifer project"]] },
  { bay: "Bay 5", slots: [[0, 4, "Scooter rebuild"], [5, 7, "Open"]] },
  { bay: "Bay 6 · weld", slots: [[3, 8, "Floor pan rust"]] },
];

export const team = [
  { n: "Ishita Rao", r: "Floor mechanic · evenings", photo: p.team[1] },
  { n: "Thursday night", r: "Members on a build", photo: p.team[2] },
];

export const faq: Record<string, [string, string][]> = {
  "Before you come": [
    ["Do I need to know how to wrench?", "Nope. Half our members started by changing their own oil here. Someone's always around to help."],
    ["Can I bring any vehicle?", "Bikes, cars, scooters, even lawnmowers. If it fits through the shutter and doesn't leak on the floor, it's welcome."],
    ["Is my first hour really free?", "Yes. Fill in the membership card and your first bay hour is on us."],
  ],
  "Safety": [
    ["Is it safe?", "Lift and welding sessions need a short safety induction first. Fire extinguishers and first aid are on the wall by the door."],
    ["What should I wear?", "Closed-toe shoes are required. Cotton or leather clothing for welding. We lend overalls and gloves."],
  ],
  "Membership": [
    ["Can I pause my membership?", "Yes, once a year for up to two months, for free."],
    ["Can I share my membership?", "Memberships are personal, but members can bring a helper into their bay."],
  ],
};
