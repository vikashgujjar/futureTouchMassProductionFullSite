import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* DrainPro: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("plumber-09");
export const to = sitePaths("plumber-09");

export const info: SiteInfo = {
  business: "DrainPro",
  legalName: "DrainPro Services Private Limited",
  industry: "plumbers-electricians",
  address: "14/2 EM Bypass, Kolkata 700107",
  city: "Kolkata",
  phone: "88881 12112",
  email: "dispatch@drainpro.in",
  hours: [["Dispatch", "24 hours, every day"], ["Night surcharge", "+₹400 between 11 pm and 6 am"]],
  updated: "1 December 2026",
  deposit: "We don't take deposits. You pay the fixed price after the job is done; the ₹299 call-out is waived when you book the work.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  code: string;
  name: string;
  priority: "P1" | "P2" | "P3";
  price: string;
  eta: string;
  photo: PhotoData;
  line: string;
  lead: string;
  log: [string, string][];
  kit: string[];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "sink-unblocking", code: "SVC-01", name: "Sink & basin unblocking", priority: "P2", price: "₹699", eta: "60 min", photo: p.gallery[4],
    line: "Kitchen sinks and basins cleared with spring rods, not acid.",
    lead: "Fish curry oil, rice and tea leaves: Kolkata kitchen drains choke fast. We clear the line with a manual or motorised spring rod, flush it with hot water and check the trap, so the sink drains like new without harsh chemicals that eat old pipes.",
    log: [["00:00", "Sink holding 8 cm of standing water"], ["00:06", "Trap removed, grease plug found 1.2 m in"], ["00:19", "Spring rod through the blockage"], ["00:27", "Hot-water flush, flow restored"]],
    kit: ["Manual and motorised spring rods", "Trap removal and clean", "Hot-water flush", "Drop sheets and clean-up"],
    steps: [["Dispatch", "Nearest van assigned; SMS with crew name and ETA."], ["Diagnose", "Trap opened and the blockage located."], ["Clear", "Spring rod through the line, never acid."], ["Close", "Flush, photos of the result and the ticket closed by SMS."]],
    faq: [["Do you use chemicals?", "No. Caustic drain cleaners damage old pipes and are dangerous to handle. We clear mechanically."], ["What if it blocks again?", "A 30-day guarantee covers the same line. If it comes back, we return free and recommend a CCTV survey."]],
  },
  {
    slug: "wc-unblocking", code: "SVC-02", name: "Toilet / WC unblocking", priority: "P2", price: "₹899", eta: "60 min", photo: p.s.bath,
    line: "Blocked WCs cleared fast, with a pan re-seal if needed.",
    lead: "A blocked toilet in a one-bathroom flat is an emergency. Our crews carry WC augers and pressure plungers to clear the pan and the soil line, re-seal the pan connector if it was leaking, and leave the bathroom disinfected.",
    log: [["00:00", "WC filling to rim on flush"], ["00:04", "Auger inserted, obstruction at pan outlet"], ["00:12", "Obstruction cleared, soil line checked"], ["00:21", "Pan re-sealed, bathroom disinfected"]],
    kit: ["WC auger and pressure plunger", "Soil-line check", "Pan connector re-seal if needed", "Disinfection of the area"],
    steps: [["Dispatch", "Crew en route with WC kit."], ["Clear", "Auger or pressure plunger clears the pan outlet."], ["Check", "Soil line flushed to make sure it runs freely."], ["Clean", "Pan re-sealed if needed and the area disinfected."]],
    faq: [["Is the pan re-seal extra?", "No, it's included in the ₹899 price when needed."], ["Can you come at night?", "Yes. Dispatch runs 24 hours; a flat ₹400 surcharge applies between 11 pm and 6 am."]],
  },
  {
    slug: "sewer-jetting", code: "SVC-03", name: "Sewer & main-line jetting", priority: "P1", price: "₹2,499", eta: "30 min", photo: p.s.pipes,
    line: "3,000 PSI water jetting for main lines, chambers and society sewers.",
    lead: "When the chamber in the courtyard overflows or sewage backs up into the ground-floor flats, it's a main-line problem. Our jetting vans blast the line clean at 3,000 PSI, cutting through grease, silt and roots, for up to 30 metres per run.",
    log: [["00:00", "Courtyard chamber overflowing"], ["00:08", "Chamber pumped down, jetting nozzle inserted"], ["00:22", "Silt and grease mass broken up at 18 m"], ["00:35", "Line flowing, chamber cleaned"]],
    kit: ["Truck-mounted 3,000 PSI jetter", "Root-cutting and grease nozzles", "Chamber pump-out", "Up to 30 m per run"],
    steps: [["Priority dispatch", "P1 tickets get the nearest jetting van within 30 minutes."], ["Pump down", "Overflowing chambers pumped out first."], ["Jet", "High-pressure jetting from chamber to chamber."], ["Verify", "Flow test and an optional camera check of the line."]],
    faq: [["Who pays for a society line?", "Usually the society. We invoice the RWA directly and send the secretary the report."], ["Will jetting damage old pipes?", "We adjust pressure for older lines and recommend a CCTV survey first if the pipe looks fragile."]],
  },
  {
    slug: "cctv-survey", code: "SVC-04", name: "CCTV drain survey", priority: "P3", price: "₹3,499", eta: "Next day", photo: p.gallery[1],
    line: "Camera inspection with a video and PDF report of what's in the pipe.",
    lead: "Recurring blockages, a smell that won't go, buying an old house: a camera on a push rod shows exactly what's inside the drain. You get the full video and a PDF report with timestamps for every crack, root intrusion or sag, and a recommended fix.",
    log: [["00:00", "Camera inserted at inspection chamber"], ["04:12", "Root ingress at joint, 11.8 m"], ["06:40", "Belly (sag) holding water, 15–17 m"], ["09:05", "Survey complete, report generated"]],
    kit: ["Self-levelling push-rod camera", "Distance counter on every frame", "Full video recording", "PDF report with findings and fix"],
    steps: [["Book", "A slot scheduled, usually the next day."], ["Survey", "Camera pushed from each chamber; every defect logged with distance."], ["Report", "Video and PDF report sent within 24 hours."], ["Fix", "Fixed-price quote for any repair, if needed."]],
    faq: [["Do I get the video?", "Yes, the full recording plus the PDF report."], ["Is it useful before buying a flat?", "Very. A survey can reveal expensive drain problems before you commit."]],
  },
  {
    slug: "grease-traps-septic", code: "SVC-05", name: "Grease traps & septic tanks", priority: "P2", price: "₹1,999", eta: "Same day", photo: p.s.wiring,
    line: "Scheduled cleaning for restaurant grease traps and septic tanks.",
    lead: "Restaurants and older houses depend on grease traps and septic tanks that are easy to forget until they overflow. We pump out, clean and inspect them on a schedule, dispose of waste responsibly and keep a log you can show inspectors.",
    log: [["00:00", "Grease trap at 90% capacity"], ["00:15", "Fats and solids pumped out"], ["00:40", "Baffles scraped, outlet checked"], ["00:55", "Trap refilled, next service scheduled"]],
    kit: ["Suction tanker for pump-out", "Baffle and outlet cleaning", "Responsible waste disposal", "Service log for your records"],
    steps: [["Survey", "Trap or tank size and access checked."], ["Pump out", "Contents removed by suction tanker."], ["Clean & inspect", "Baffles, inlet and outlet cleaned and checked."], ["Schedule", "Next service booked and logged."]],
    faq: [["How often should a grease trap be cleaned?", "Busy restaurant kitchens usually need it monthly; we set the schedule after the first visit."], ["Do you handle disposal?", "Yes, waste is taken away and disposed of responsibly."]],
  },
];

export const priorities: [string, string, string, string][] = [
  ["P1", "Sewage backflow / overflowing chamber", "30 min", "#ff3b30"],
  ["P2", "Blocked toilet, sink or floor trap", "60 min", "#ffb020"],
  ["P3", "Slow drains, CCTV survey, scheduled work", "Same / next day", "#b6ff3b"],
];

export const prices: [string, string, string][] = [
  ["Call-out & diagnosis", "₹299", "Waived if job booked"],
  ["Sink / basin unblock", "₹699", "Manual & spring rod"],
  ["WC unblock", "₹899", "Incl. pan re-seal if needed"],
  ["Grease trap clean", "₹1,999", "Up to 100 litres"],
  ["Main line jetting", "₹2,499", "Up to 30 m, 3,000 PSI"],
  ["CCTV inspection + report", "₹3,499", "Video & PDF report"],
  ["Night surcharge (11pm–6am)", "+₹400", "Flat, no hourly rates"],
];

export const board: [string, string, string, string, string][] = [
  ["#DP-48207", "Ballygunge", "WC blocked", "Resolved", "38 min"],
  ["#DP-48209", "New Town", "Chamber overflow", "On site", "—"],
  ["#DP-48210", "Behala", "Sink clogged", "En route", "ETA 12 min"],
  ["#DP-48211", "Salt Lake", "Main line", "Resolved", "41 min"],
  ["#DP-48212", "Park Street", "CCTV survey", "Scheduled", "Tomorrow 10am"],
];

export const zones: [string, string, string][] = [
  ["Salt Lake · New Town · Rajarhat", "35 min", "8 vans"],
  ["Park Street · Ballygunge · Bhowanipore", "40 min", "6 vans"],
  ["Behala · Tollygunge · Jadavpur", "45 min", "5 vans"],
  ["Howrah · Dum Dum · Barasat", "50 min", "5 vans"],
];

export const closed: [string, string, string, string][] = [
  ["#DP-48213", "Kitchen sink blocked, water backing up", "Cleared in 38 min. Lovely chap, explained everything.", "Ananya, Ballygunge"],
  ["#DP-48177", "Bathroom floor trap overflowing", "Came at 2 am, sorted by 3. Saved our flat below.", "Rohit, Jadavpur"],
  ["#DP-48102", "Society main line choked", "CCTV survey showed the root ingress. Fixed same day.", "Secretary, Lake Gardens"],
];

export const crew = [
  { id: "CREW-07", n: "Sujoy Das", r: "Jetting van lead" },
  { id: "CREW-12", n: "Abdul Rahim", r: "Senior drain technician" },
  { id: "CREW-03", n: "Partha Ghosh", r: "CCTV survey specialist" },
];

export const faq: Record<string, [string, string][]> = {
  "Dispatch": [
    ["How fast can you get here?", "P1 emergencies within 30 minutes in most zones, P2 within an hour. Average response to a call is 4 minutes."],
    ["Do you work at night and on holidays?", "Yes, 24 hours every day, including Durga Puja. A flat ₹400 surcharge applies from 11 pm to 6 am."],
  ],
  "Prices": [
    ["Are the prices really fixed?", "Yes. The price list is what you pay, with no hourly rates. If the job turns out to be bigger, we quote before doing more."],
    ["Do I pay for the call-out?", "₹299 for diagnosis, waived if you book the work."],
  ],
  "After the job": [
    ["Is there a guarantee?", "30 days on unblocking: if the same line blocks again, we come back free."],
    ["Do I get proof of the work?", "Yes. Photos of the finished job by SMS, and a full video and report for CCTV surveys."],
  ],
};
