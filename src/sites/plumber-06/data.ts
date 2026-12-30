import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Circuit House: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("plumber-06");
export const to = sitePaths("plumber-06");

export const info: SiteInfo = {
  business: "Circuit House",
  legalName: "Circuit House Automation Private Limited",
  industry: "plumbers-electricians",
  address: "Plot 22, Road No. 36, Jubilee Hills, Hyderabad 500033",
  city: "Hyderabad",
  phone: "040 4888 1122",
  email: "hello@circuithouse.in",
  hours: [["Experience centre", "Tue – Sun, 10 am – 7 pm"], ["Support line", "Every day, 8 am – 10 pm"]],
  updated: "1 December 2026",
  deposit: "Automation projects are billed 50% on order (for devices), 40% when installation is complete and 10% after a two-week settling-in period.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  module: string;
  status: string;
  from: string;
  photo: PhotoData;
  line: string;
  lead: string;
  features: [string, string][];
  scene: [string, string[]];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "lighting-scenes", name: "Lighting & scenes", module: "LIGHT", status: "23 lights · 6 scenes", from: "₹45,000", photo: p.gallery[2],
    line: "Tunable-white LEDs and one-tap scenes for every mood.",
    lead: "Bright and cool for work, warm and low for dinner, a soft path to the kitchen at 2 am. We retrofit smart switches into your existing boxes, fit tunable-white LEDs where they matter, and program scenes so one tap sets the whole room.",
    features: [["Retrofit switches", "Fit existing boxes, keep your plates"], ["Tunable white", "2700 K warm to 6500 K daylight"], ["Scenes", "One tap or one word sets the room"], ["Schedules", "Lights follow sunrise and sunset"]],
    scene: ["Dinner", ["Dining pendant to 70%, warm white", "Living ceiling off, cove to 30%", "Kitchen task lights off"]],
    steps: [["Map", "Every switch and circuit mapped during the walkthrough."], ["Plan", "Scenes designed room by room with you in the app."], ["Retrofit", "Smart modules fitted behind existing switches."], ["Tune", "Colour temperature and levels tuned at night."]],
    faq: [["Do I need new wiring?", "Usually not. Our switches need a neutral wire, which most homes built after 2005 already have. We check during the audit."], ["What if the Wi-Fi goes down?", "Switches still work by hand, and local scenes keep running on the hub."]],
  },
  {
    slug: "climate-control", name: "Climate control", module: "CLIMATE", status: "4 ACs · 24°C", from: "₹28,000", photo: p.gallery[4],
    line: "Smart IR and VRV integration, schedules and energy reports.",
    lead: "Hyderabad summers run ACs for eight months. We connect split ACs through smart IR controllers or integrate your VRV system directly, then set schedules, geofencing and limits so rooms are cool when you arrive and off when you leave.",
    features: [["Split & VRV", "IR controllers or direct integration"], ["Geofencing", "Cools before you reach home"], ["Limits", "Kids' rooms capped at 24°C"], ["Energy report", "Monthly hours and units per AC"]],
    scene: ["Coming home", ["Living AC on at 25°C, 15 minutes before arrival", "Bedroom AC on at 26°C at 10 pm", "All ACs off when the last phone leaves"]],
    steps: [["Survey", "AC models, VRV gateway and room sizes checked."], ["Connect", "Controllers or gateway installed and paired."], ["Set rules", "Schedules, limits and geofencing configured."], ["Report", "Energy dashboard set up for the family."]],
    faq: [["Will it work with my AC brand?", "IR control works with virtually any split AC. VRV integration depends on the gateway; we confirm before quoting."], ["Does it really save power?", "Most families see fewer AC hours simply because nothing is left running in empty rooms."]],
  },
  {
    slug: "security-access", name: "Security & access", module: "SECURE", status: "Armed · 2 cameras", from: "₹38,000", photo: p.cta,
    line: "Video doorbells, smart locks and sensor alerts on your phone.",
    lead: "See who's at the door from anywhere, let the cook in with a one-time code, get an alert if the balcony door opens at night. We install video doorbells, smart locks, cameras and sensors, all on one app with family access.",
    features: [["Video doorbell", "Answer from your phone, anywhere"], ["Smart lock", "PIN, fingerprint, card or one-time code"], ["Sensors", "Doors, windows, water leaks, smoke"], ["Cameras", "Local recording, no monthly fee"]],
    scene: ["Leaving home", ["Door locks and cameras arm", "All lights & ACs switch off", "Water pump cuts out", "Random lights simulate presence at night"]],
    steps: [["Assess", "Doors, entry points and Wi-Fi coverage checked."], ["Install", "Lock, doorbell, cameras and sensors fitted."], ["Access", "Family members and staff codes set up."], ["Test", "Every alert triggered and checked on each phone."]],
    faq: [["What if the lock battery dies?", "You get alerts weeks ahead, and every lock has a mechanical key and an emergency power contact."], ["Is my camera footage stored in the cloud?", "By default it records locally on a drive in your home. Cloud backup is optional."]],
  },
  {
    slug: "structured-wiring", name: "Structured wiring", module: "NETWORK", status: "Mesh · 6 nodes", from: "₹55,000", photo: p.s.panel,
    line: "Cat-6 backbone, mesh Wi-Fi and a neat rack for every device.",
    lead: "A smart home is only as good as its network. During interiors we lay a Cat-6 backbone to every room, fit a tidy rack for the router, hub and recorder, and set up wired mesh Wi-Fi so there are no dead corners.",
    features: [["Cat-6 backbone", "Wired point in every room"], ["Mesh Wi-Fi", "Wired backhaul, no dead zones"], ["Rack", "Router, hub, NVR and UPS in one place"], ["Labelled", "Every cable tagged at both ends"]],
    scene: ["Work from home", ["Study access point prioritised", "Video calls get bandwidth first", "Smart TV updates paused till 6 pm"]],
    steps: [["Plan", "Points and rack location drawn on your floor plan."], ["Lay", "Cable laid in conduit before plaster or false ceiling."], ["Terminate", "Patch panel, rack and access points fitted."], ["Certify", "Every point tested for speed and labelled."]],
    faq: [["Is it too late if my interiors are done?", "We can often run cable through existing conduit or false ceilings. Otherwise wireless mesh still works well."], ["Which internet provider should I use?", "Any. We set up whichever connection you have and can add a second for backup."]],
  },
  {
    slug: "ev-energy", name: "EV & energy", module: "ENERGY", status: "Charging · 7.4 kW", from: "₹32,000", photo: p.gallery[5],
    line: "Home EV chargers, solar monitoring and whole-home energy dashboards.",
    lead: "Charge your car when power is cheapest, see what your solar panels made today, and know which room is using the most. We install EV chargers on their own circuit and tie them, your inverter and your meter into one energy view.",
    features: [["EV charger", "7.4 kW, own circuit and protection"], ["Off-peak charging", "Starts automatically at night"], ["Solar view", "Generation and export in the app"], ["Energy meter", "Room-by-room consumption"]],
    scene: ["Night tariff", ["Car starts charging at 11 pm", "Geyser heats before 6 am", "Pump runs on the off-peak window"]],
    steps: [["Load check", "Sanctioned load and parking distance checked."], ["Install", "Charger, protection and energy meter fitted."], ["Connect", "Charger, inverter and meter linked to the app."], ["Automate", "Charging and heavy loads scheduled off-peak."]],
    faq: [["Can I install a charger in an apartment parking?", "Usually yes, with the association's approval. We provide the drawings they ask for."], ["Do you install solar panels?", "We integrate and monitor existing systems. For new solar we work with a partner installer."]],
  },
];

export const scenes: [string, string, PhotoData, string[]][] = [
  ["6:30 am", "Good morning", p.s.lights, ["Curtains open to 60%", "Geyser switches on for 20 minutes", "Kitchen lights fade up to warm white", "Weather & traffic read out on the speaker"]],
  ["9:10 am", "Away", p.gallery[1], ["All lights & ACs switch off", "Door locks and cameras arm", "Water pump cuts out", "Random lights simulate presence at night"]],
  ["9:00 pm", "Movie night", p.gallery[4], ["Ceiling lights off, cove lights to 10%", "Blinds close", "Projector & soundbar power on", "Doorbell goes to phone-only"]],
];

export const packages = [
  { n: "Starter", pr: "₹85,000", d: "2BHK lighting & climate", f: ["12 smart switches", "2 AC controllers", "App & voice setup"] },
  { n: "Complete", pr: "₹2.4 L", d: "3BHK full automation", f: ["Lighting, climate & curtains", "Smart lock + video doorbell", "Mesh Wi-Fi & Cat-6", "Scene programming"], hot: true },
  { n: "Villa", pr: "Custom", d: "Independent homes", f: ["KNX / wired backbone", "Multi-zone audio", "CCTV & perimeter", "Annual service"] },
];

export const steps: [string, string][] = [
  ["Walkthrough", "A 45-minute home visit to map rooms, switches and what you want automated."],
  ["Design", "A room-by-room plan in the app, with a fixed price before anything is drilled."],
  ["Install", "Retrofit smart switches into existing boxes. No re-plastering in most homes."],
  ["Handover", "We set up scenes, voice control and family access, then train everyone."],
];

export const team = [
  { n: "Karthik Reddy", i: "KR", r: "Founder · Systems design" },
  { n: "Sana Fatima", i: "SF", r: "Scene design & handover" },
  { n: "Mahesh Goud", i: "MG", r: "Installation lead" },
  { n: "Nikhil Rao", i: "NR", r: "Networks & security" },
];

export const reviews = [
  { n: "Ritika & Sameer", a: "3BHK, Gachibowli", q: "“Goodnight” turns off 23 lights, locks the door and sets the AC to 26°. My dad uses it more than I do." },
  { n: "Farhan Q.", a: "Villa, Kokapet", q: "They kept our old switch plates and made them smart. Nobody can tell, except the electricity bill." },
  { n: "Deepa M.", a: "Apartment, Kondapur", q: "The handover session was brilliant. My mother-in-law sets the morning scene by voice now." },
];

export const faq: Record<string, [string, string][]> = {
  "Before you start": [
    ["Do I need to rewire my home?", "Rarely. Our switches retrofit into existing boxes. We need a neutral wire, which we check during the free audit."],
    ["Can I start small?", "Yes. Many families start with lighting in the living room and add rooms later; everything joins the same app."],
  ],
  "Using it": [
    ["What if the internet goes down?", "Switches work by hand, and the hub runs local scenes and schedules without the internet."],
    ["Which voice assistants work?", "All the popular ones. We set up whichever you already use, or none at all."],
  ],
  "Support": [
    ["What happens after handover?", "Two weeks of settling-in support, then a support line every day from 8 am to 10 pm."],
    ["Is there an annual service?", "Optional. It covers firmware updates, a yearly visit and scene changes as your family's routine changes."],
  ],
};
