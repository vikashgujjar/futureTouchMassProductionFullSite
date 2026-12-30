import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Sharma & Sons Plumbing: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("plumber-03");
export const to = sitePaths("plumber-03");

export const info: SiteInfo = {
  business: "Sharma & Sons Plumbing",
  legalName: "Sharma & Sons Plumbing Works",
  industry: "plumbers-electricians",
  address: "B-14, Ring Road Market, Lajpat Nagar IV, New Delhi 110024",
  city: "New Delhi",
  phone: "011 2654 3210",
  email: "help@sharmaandsons.in",
  hours: [["Mon – Sat", "8 am – 8 pm"], ["Sunday", "9 am – 2 pm, repairs only"], ["Emergencies", "Any time: leaks, bursts, blockages"]],
  updated: "1 December 2026",
  deposit: "Repairs are paid after the work. Bathroom renovations need a 25% advance for materials, written on your quote and adjusted in the final bill.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  no: string;
  name: string;
  from: string;
  photo: PhotoData;
  line: string;
  lead: string;
  rates: [string, string][];
  steps: [string, string][];
  promise: string[];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "taps-leaks", no: "01", name: "Taps, pipes & leaks", from: "₹349", photo: p.gallery[0],
    line: "Dripping taps, burst joints and damp walls, fixed the same day.",
    lead: "A tap that drips all night wastes more than a bucket of water. We carry washers, cartridges and fittings for every common brand in the van, so most leaks are fixed on the first visit, with no second trip to the market.",
    rates: [["Tap washer or cartridge", "₹349"], ["Mixer / diverter repair", "₹549"], ["Joint or pipe section", "₹649"], ["Angle valve replacement", "₹399 + part"]],
    steps: [["Look", "We find where the water is really coming from, which is not always where the patch is."], ["Quote", "You see the price on paper before we open anything."], ["Fix", "Worn parts replaced with branded spares from the van."], ["Check", "We run every tap in the house for five minutes before we leave."]],
    promise: ["Same-day visit when you call before 2 pm", "Spares carried in the van", "90-day guarantee on the repair"],
    faq: [["Do you bring the spare parts?", "Yes, the common ones. If your fitting is rare, we tell you the exact part and price first."], ["Is there a visit charge?", "₹199, waived if you go ahead with the repair."]],
  },
  {
    slug: "blocked-drains", no: "02", name: "Blocked drains & sinks", from: "₹499", photo: p.gallery[4],
    line: "Kitchen sinks, bathroom floor traps and soil lines, cleared properly.",
    lead: "Oil, hair and soap build up in every Delhi drain. We clear the blockage with a motorised spring, flush the line, and tell you honestly if a pipe has sagged or cracked, so it doesn't come back next month.",
    rates: [["Kitchen sink blockage", "₹499"], ["Bathroom floor trap", "₹449"], ["WC blockage", "₹699"], ["Main soil line, per run", "₹1,499"]],
    steps: [["Find", "We find which stretch is blocked before we start."], ["Clear", "Motorised spring or pressure pump, never acid."], ["Flush", "Hot water flushed through to carry the debris away."], ["Advise", "Simple tips to stop it happening again, and a note if a pipe needs replacing."]],
    promise: ["No acid or caustic chemicals", "Drop sheets on every floor", "30-day guarantee on the clearing"],
    faq: [["Will you use chemicals?", "No. Acids damage old pipes. We clear the line mechanically."], ["Can you clear the society's main line?", "Yes, with the RWA's permission. We'll quote per run."]],
  },
  {
    slug: "geysers", no: "03", name: "Geyser fitting & repair", from: "₹599", photo: p.hero,
    line: "New installations, element and thermostat repairs, descaling.",
    lead: "Delhi's hard water kills geyser elements early. We install new geysers on proper brackets with a pressure-release valve, and repair or descale older ones so they heat faster and use less power.",
    rates: [["New geyser installation", "₹799"], ["Element replacement", "₹599 + part"], ["Thermostat replacement", "₹549 + part"], ["Descaling service", "₹899"]],
    steps: [["Test", "We check the element, thermostat and wiring before replacing anything."], ["Fix or fit", "Repairs with branded parts, or a new unit mounted on a load-tested bracket."], ["Safety", "Pressure-release valve fitted and the earth connection checked."], ["Explain", "We show you the right temperature setting to save power."]],
    promise: ["Pressure-release valve always fitted", "Earth connection checked", "90-day guarantee on repairs"],
    faq: [["Should I repair or replace?", "If the tank is leaking, replace. If it's the element or thermostat, a repair is usually worth it. We'll tell you honestly."], ["Do you sell geysers?", "We can bring one at shop price, or fit the one you've bought."]],
  },
  {
    slug: "bathroom-renovation", no: "04", name: "Bathroom renovation", from: "₹65,000", photo: p.s.bath,
    line: "New pipes, fittings and tiles, done by the family in two weeks.",
    lead: "We redo bathrooms the way we'd do our own: new concealed CPVC lines, pressure-tested before a single tile goes on, proper slopes to the drain, and waterproofing under the floor. One family member manages your job from start to finish.",
    rates: [["Pipes & fittings only", "from ₹38,000"], ["Full renovation, standard", "from ₹65,000"], ["Full renovation, premium", "from ₹1,10,000"], ["Waterproofing, per sq ft", "₹85"]],
    steps: [["Visit & sketch", "We measure, discuss fittings and give a written quote within two days."], ["Break & pipe", "Old lines out; new concealed CPVC lines laid and pressure-tested for 24 hours."], ["Waterproof & tile", "Floor waterproofed, slopes set, tiles laid."], ["Fit & hand over", "Fittings installed, everything tested, and the bathroom cleaned before handover."]],
    promise: ["One family member manages your job", "24-hour pressure test before tiling", "2-year guarantee on plumbing work"],
    faq: [["How long does it take?", "Usually 10–14 working days for a standard bathroom."], ["Can I choose my own tiles and fittings?", "Of course. We can also take you to the suppliers we've trusted for decades."]],
  },
  {
    slug: "ro-purifiers", no: "05", name: "RO & water purifier fitting", from: "₹449", photo: p.s.fixtures,
    line: "Purifier installation, filter changes and kitchen sink fittings.",
    lead: "We install wall-mounted and under-sink purifiers with a proper tapping from the line, a separate waste outlet and a pressure check, so your purifier works as the manufacturer intended and nothing drips into the cabinet.",
    rates: [["Purifier installation", "₹449"], ["Kitchen sink tap or mixer", "₹399"], ["Booster pump fitting", "₹699"], ["Water pressure check", "Free with any job"]],
    steps: [["Check pressure", "We test your line pressure, since low pressure ruins RO membranes."], ["Tap & mount", "A proper tapping and a level, secure mounting."], ["Waste line", "A separate waste outlet so the reject water goes to the drain, not the cabinet."], ["Run & test", "The first tanks are flushed and the joints checked for drips."]],
    promise: ["Separate waste outlet", "Pressure checked first", "90-day guarantee on fitting"],
    faq: [["Do you service purifiers?", "We do the plumbing side: installation, taps and pressure. Filter changes are best done under your brand's service plan."], ["Can you move a purifier?", "Yes, ₹549 including new tubing."]],
  },
  {
    slug: "pumps-tanks", no: "06", name: "Motors, pumps & tanks", from: "₹649", photo: p.s.pipes,
    line: "Motor repair, pressure pumps and overhead tank cleaning.",
    lead: "When the overhead tank runs dry at 7 am, the whole house stops. We repair and replace water motors, fit pressure pumps for weak top floors, and clean overhead tanks properly: drained, scrubbed and disinfected.",
    rates: [["Motor repair", "₹649 + parts"], ["New motor fitting", "₹999"], ["Pressure pump fitting", "₹1,199"], ["Overhead tank cleaning", "₹1,299"]],
    steps: [["Diagnose", "Motor, capacitor, float switch or air lock: we find which."], ["Repair or fit", "Rewinding, new capacitor or a new motor, as needed."], ["Clean tanks", "Tanks drained, scrubbed, disinfected and rinsed."], ["Test", "The tank filled and the cut-off checked before we leave."]],
    promise: ["Tank cleaning without harsh chemicals", "Float switch checked free", "6-month guarantee on motor repairs"],
    faq: [["How often should tanks be cleaned?", "Every six months in Delhi, before and after the monsoon."], ["Can you fix low pressure on the top floor?", "Usually, with a pressure pump on the line. We check the tank height and pipe size first."]],
  },
];

export const family = [
  { n: "Vinod Sharma", r: "Second generation", d: "28 years with the tools. Handles every renovation quote himself." },
  { n: "Rahul Sharma", r: "Third generation · Operations", d: "Runs the vans, the schedule and the phone line." },
  { n: "Sunil Sharma", r: "Second generation · Head plumber", d: "Trains every new plumber who joins the shop." },
];

export const timeline: [string, string][] = [
  ["1979", "Ram Prakash Sharma starts out with a bicycle and a toolbag in Lajpat Nagar."],
  ["1998", "Sons Vinod and Sunil join; the first shop opens on Ring Road."],
  ["2015", "Granddaughter Pooja brings online booking and our first four vans."],
  ["Today", "Twelve vans, 34 plumbers, and still answering the phone ourselves."],
];

export const promises: [string, string][] = [
  ["On time, or ₹200 off", "If we're late beyond our 30-minute window, your visit gets cheaper. Simple."],
  ["We leave it cleaner", "Shoe covers, drop sheets and a full clean-up before we go."],
  ["Price before work", "You approve a written quote first. No surprises on the bill."],
  ["Senior-citizen discount", "10% off labour for households where everyone is over 60."],
];

export const areas = ["Lajpat Nagar", "Defence Colony", "Greater Kailash", "Malviya Nagar", "Hauz Khas", "Saket", "Kalkaji", "Green Park", "Jangpura", "South Extension"];

export const reviews = [
  { n: "Mrs. Kapoor", a: "Defence Colony", q: "Three generations of Sharmas have fixed three generations of our bathrooms. Wouldn't call anyone else." },
  { n: "Arjun M.", a: "Greater Kailash", q: "Pooja sorted a booking on WhatsApp at 9pm and Sunil-ji was here by 10am. Polite, neat and fair." },
  { n: "Mr. Bhatia", a: "Malviya Nagar", q: "Our bathroom was finished in twelve days and they tested the pipes for a full day before tiling. Not one leak since." },
];

export const faq: Record<string, [string, string][]> = {
  "Booking a visit": [
    ["How quickly can you come?", "Same day if you call before 2 pm, in a 30-minute arrival window. Emergencies, any time."],
    ["Is there a visit charge?", "₹199, waived if you go ahead with the repair."],
    ["Which areas do you cover?", "South and central Delhi, from Jangpura to Saket. Call if you're just outside; we often still come."],
  ],
  "Prices & payment": [
    ["Will I know the price first?", "Always. You approve a written quote before work starts."],
    ["How can I pay?", "UPI, card or cash after the work. Renovations need a 25% advance for materials."],
  ],
  "Guarantees": [
    ["What if the problem comes back?", "Call us within the guarantee period (30 days to 2 years, depending on the job) and we fix it free."],
    ["Do you use branded parts?", "Yes. We tell you the brand on the quote, and you can choose another if you prefer."],
  ],
};
