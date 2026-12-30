import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Highway Tyres: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("auto-workshop-07");
export const to = sitePaths("auto-workshop-07");

export const info: SiteInfo = {
  business: "Highway Tyres",
  legalName: "Highway Tyres & Alignment Pvt. Ltd.",
  industry: "car-workshops",
  address: "Head office: 88 Anna Salai, Guindy, Chennai 600032",
  city: "Chennai",
  phone: "1800 419 9900",
  email: "care@highwaytyres.in",
  hours: [["All six branches", "7 am – 10 pm, 365 days"], ["Toll-free helpline", "1800 419 9900, 24 hours"]],
  updated: "1 December 2026",
  deposit: "Tyres reserved online are held for 48 hours without payment. Special-order sizes need a 20% advance, adjusted at fitting.",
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
  price: string;
  time: string;
  photo: PhotoData;
  line: string;
  lead: string;
  specs: [string, string][];
  checks: string[];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "tyre-replacement", name: "Tyre replacement", price: "Free fitting on 4 tyres", time: "40 min for a set", photo: p.gallery[0],
    line: "40+ brands in stock, fitted, balanced and nitrogen-filled at no extra cost on a set of four.",
    lead: "Tell us your car or read us your sidewall, and we'll show you the tyres that fit at three prices: value, best-seller and premium. Buy a set of four and fitting, valves, balancing and nitrogen are free; your old tyres are recycled.",
    specs: [["Stock", "40+ brands, every common size"], ["Fitting", "Free on a set of four"], ["Valves", "New with every tyre"], ["Old tyres", "Recycled responsibly"]],
    checks: ["Size, load and speed rating matched to your car", "New valves fitted", "Wheels balanced on the machine", "Nitrogen filled and pressures set"],
    steps: [["Read", "We read your sidewall or look up your car."], ["Choose", "Three options at three prices."], ["Fit", "Old tyres off, new tyres on, new valves."], ["Balance", "Balanced, nitrogen-filled and torqued."]],
    faq: [["Do you fit tyres bought online?", "Yes. Fitting, balancing and valve replacement for tyres bought elsewhere is ₹250 per tyre."], ["Can I mix brands?", "Best not on the same axle. Different tyres grip differently; we'll advise if you're replacing only two."]],
  },
  {
    slug: "wheel-alignment", name: "3D wheel alignment", price: "₹699", time: "30 min", photo: p.s.tyres,
    line: "Camera-based alignment to your manufacturer's angles, with a before-and-after printout.",
    lead: "Potholes and speed breakers knock wheels out of line, so your car pulls and your tyres wear on one edge. Our 3D aligner reads all four wheels with cameras and we set toe, camber and caster to your manufacturer's figures, then hand you the printout.",
    specs: [["Equipment", "3D camera aligner"], ["Angles", "Toe, camber, caster"], ["Report", "Before & after printout"], ["Offer", "₹999 with balancing on any tyre purchase"]],
    checks: ["All four wheels measured", "Steering centred", "Angles set to manufacturer spec", "Road test after"],
    steps: [["Mount", "Targets clamped to all four wheels."], ["Measure", "Cameras read the current angles."], ["Adjust", "Toe and camber set to spec."], ["Print", "Before-and-after report in your hand."]],
    faq: [["How often should I get wheel alignment?", "Every 5,000 km, after fitting new tyres, or sooner if your steering pulls or the tyres wear unevenly."], ["My steering wheel is off-centre. Is that alignment?", "Usually, yes. We centre the steering as part of every alignment."]],
  },
  {
    slug: "wheel-balancing", name: "Computerised balancing", price: "₹399", time: "20 min", photo: p.gallery[1],
    line: "Each wheel spun and weighted so there's no shake at highway speeds.",
    lead: "A wheel that's a few grams heavy on one side shakes the steering at 80 km/h and wears suspension parts. We spin each wheel on a computerised balancer and add precise weights until it runs true.",
    specs: [["Machine", "Computerised wheel balancer"], ["Weights", "Clip-on or adhesive for alloys"], ["Wheels", "All four"], ["Offer", "Free with any set of tyres"]],
    checks: ["Each wheel spun and measured", "Old weights removed", "Adhesive weights for alloy wheels", "Road test at speed"],
    steps: [["Remove", "Wheels off, old weights removed."], ["Spin", "Each wheel measured on the balancer."], ["Weight", "Precise weights added."], ["Refit", "Torqued and road-tested."]],
    faq: [["Why does my steering shake at speed?", "Most often an unbalanced wheel. If balancing doesn't cure it, we'll check for a bent rim or worn parts."], ["Do you balance alloys without marking them?", "Yes, with adhesive weights on the inside of the rim."]],
  },
  {
    slug: "puncture-sidewall-check", name: "Puncture & sidewall check", price: "₹149", time: "15 min", photo: p.gallery[5],
    line: "Punctures repaired from the inside, and an honest check of every sidewall.",
    lead: "We repair punctures properly, from the inside with a patch plug, not just a string from outside. And while the wheel is off, we check the sidewall for bulges and cuts that mean the tyre isn't safe to repair at all.",
    specs: [["Repair", "Inside patch plug"], ["Check", "Sidewall, tread & age"], ["Safety", "Honest repair-or-replace advice"], ["Nitrogen", "Free top-up"]],
    checks: ["Tyre removed from the rim for inspection", "Inside patch-plug repair", "Sidewall checked for bulges and cuts", "Pressure and nitrogen top-up"],
    steps: [["Find", "Leak located in a water tank."], ["Inspect", "Tyre off the rim, inside checked."], ["Repair", "Patch plug from the inside."], ["Test", "Inflated, leak-tested and balanced."]],
    faq: [["Can every puncture be repaired?", "No. Punctures in the sidewall or shoulder, or bigger than 6 mm, aren't safe to repair. We'll show you why."], ["Is a tubeless puncture urgent?", "Get it seen within a day. Driving on a soft tyre damages it beyond repair."]],
  },
  {
    slug: "alloy-wheel-repair", name: "Alloy wheel repair", price: "₹1,800", time: "Same day", photo: p.gallery[3],
    line: "Kerbed, scratched and bent alloys straightened and refinished.",
    lead: "Kerbing and potholes leave alloys scratched or slightly bent. We straighten bent rims on a hydraulic press, repair scratches and refinish the face to match, and check every repaired wheel for run-out before it goes back on.",
    specs: [["Straightening", "Hydraulic press"], ["Refinish", "Colour-matched paint or diamond cut"], ["Check", "Run-out measured after"], ["Time", "Same day for most wheels"]],
    checks: ["Damage and run-out measured", "Cracks inspected; cracked wheels not repaired", "Straightened and refinished", "Run-out re-checked"],
    steps: [["Assess", "Damage and run-out measured."], ["Straighten", "Rim straightened on the press."], ["Refinish", "Face repaired and painted."], ["Check", "Run-out re-measured, wheel refitted."]],
    faq: [["Can you repair a cracked alloy?", "We don't. Welded cracks can fail; a cracked wheel should be replaced."], ["Will the colour match?", "We match the finish to your other wheels, or refinish all four for a perfect match."]],
  },
  {
    slug: "suspension-check", name: "Suspension check", price: "₹299", time: "20 min", photo: p.s.diagnostics,
    line: "Shocks, bushes and links checked on the lift, so new tyres wear evenly.",
    lead: "Worn suspension makes new tyres cup and wear unevenly, and no alignment will hold on loose parts. We check shocks, bushes, ball joints and links on the lift and tell you honestly what needs attention.",
    specs: [["Shocks", "Bounce and leak test"], ["Bushes", "Checked for play"], ["Joints", "Ball joints and links"], ["Report", "Photos of anything worn"]],
    checks: ["Shock absorbers bounce-tested", "Bushes and ball joints checked for play", "Steering linkage inspected", "Photos of any worn parts"],
    steps: [["Lift", "Car raised and wheels loaded."], ["Inspect", "Every joint and bush checked."], ["Photograph", "Worn parts photographed."], ["Advise", "Honest advice and a quote if needed."]],
    faq: [["Do you repair suspension?", "We replace shocks, links and bushes at the larger branches, and quote before any work."], ["Why check suspension when buying tyres?", "Because worn suspension ruins new tyres fast. It's cheaper to fix the cause first."]],
  },
];

export const branches: { n: string; a: string; ph: string; km: number }[] = [
  { n: "Chennai — GST Road", a: "Tambaram, near Toll Plaza", ph: "044 2226 1100", km: 0 },
  { n: "Chennai — OMR", a: "Thoraipakkam, 200 ft Road", ph: "044 2496 7700", km: 12 },
  { n: "Chengalpattu", a: "NH-32, Paranur", ph: "044 2742 3300", km: 32 },
  { n: "Villupuram", a: "Trichy Highway bypass", ph: "04146 22 4400", km: 135 },
  { n: "Tiruchirappalli", a: "Madurai Road, Mannarpuram", ph: "0431 241 8800", km: 300 },
  { n: "Madurai", a: "Ring Road, Mattuthavani", ph: "0452 258 5500", km: 430 },
];

export const sidewall: { code: string; label: string; meaning: string }[] = [
  { code: "205", label: "Width", meaning: "The tyre is 205 mm wide, sidewall to sidewall." },
  { code: "/55", label: "Aspect ratio", meaning: "The sidewall height is 55% of the width." },
  { code: "R16", label: "Rim", meaning: "Radial construction, for a 16-inch wheel." },
  { code: "91", label: "Load index", meaning: "Each tyre can carry up to 615 kg." },
  { code: "V", label: "Speed rating", meaning: "Rated for sustained speeds up to 240 km/h." },
];

export const offers: [string, string, string][] = [
  ["Buy 3, get 1 free", "On selected 15\" and 16\" tyres", "Ask at any branch"],
  ["Alignment + balancing", "₹999 instead of ₹1,400 with any tyre purchase", "ALIGN999"],
  ["Free nitrogen for life", "On every tyre fitted at our branches", "Automatic"],
];

export const team = [{ n: "S. Ramasamy", r: "Founder · forty years in tyres", photo: p.team[0] }];

export const faq: Record<string, [string, string][]> = {
  "Tyres": [
    ["When do tyres need replacing?", "At 1.6 mm tread depth (the legal minimum) or around 5–6 years of age, whichever comes first. We check both for free."],
    ["How do I read my tyre's age?", "Look for the four-digit DOT code on the sidewall: 2423 means week 24 of 2023."],
    ["Do you fit tyres bought online?", "Yes. Fitting, balancing and valve replacement for tyres bought elsewhere is ₹250 per tyre."],
  ],
  "Alignment & balancing": [
    ["How often should I get wheel alignment?", "Every 5,000 km, after fitting new tyres, or sooner if your steering pulls or the tyres wear unevenly."],
    ["Is nitrogen really better than air?", "It leaks out more slowly, so pressures stay right for longer. It's free for life on tyres we fit."],
  ],
  "Branches & booking": [
    ["Are branches open on holidays?", "Yes, all six are open 7 am – 10 pm, 365 days a year."],
    ["Can I reserve tyres?", "Yes. Book online and we hold your tyres and a bay for 48 hours."],
  ],
};
