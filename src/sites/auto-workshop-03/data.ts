import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Shine Lab Detailing: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("auto-workshop-03");
export const to = sitePaths("auto-workshop-03");

export const info: SiteInfo = {
  business: "Shine Lab",
  legalName: "Shine Lab Detailing Studio",
  industry: "car-workshops",
  address: "Road No. 12, Banjara Hills, Hyderabad 500034",
  city: "Hyderabad",
  phone: "+91 90001 11222",
  email: "studio@shinelab.in",
  hours: [["Tue – Sun", "9 am – 7 pm"], ["Monday", "Closed"], ["Drop-off", "By booked slot only"]],
  updated: "1 December 2026",
  deposit: "Ceramic coating and PPF bookings need a 25% advance to hold the bay for the days the work takes, adjusted against the final invoice.",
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
  price: string;
  days: string;
  gu: [number, number];
  photo: PhotoData;
  line: string;
  lead: string;
  layers: [string, string][];
  includes: string[];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "paint-correction", no: "01", name: "Paint correction", price: "₹8,500", days: "1 day", gu: [58, 88], photo: p.about,
    line: "Machine polishing that removes 85–95% of swirls, holograms and oxidation.",
    lead: "Swirls are tiny scratches in the clear coat that scatter light and dull the colour. We measure paint depth panel by panel, then machine-polish in one or two stages, taking off only a few microns of clear coat, until the surface is flat enough to reflect like glass.",
    layers: [["Clear coat", "Levelled by 2–6 µm"], ["Base colour", "Untouched"], ["Primer", "Untouched"], ["Metal", "Untouched"]],
    includes: ["Paint depth measured panel by panel", "Iron and tar decontamination", "Clay bar and IPA wipe-down", "Gloss readings logged before and after"],
    steps: [["Inspect", "Paint gauge and lighting inspection."], ["Decontaminate", "Snow foam, iron fallout, clay bar."], ["Correct", "Rotary and DA machine polishing."], ["Seal", "A 6-month sealant to protect the finish."]],
    faq: [["Will polishing thin my paint?", "Slightly, and that's why we measure first. A correction removes a few microns from a clear coat that's usually 35–50 µm thick."], ["Can every scratch be removed?", "Scratches you can catch with a fingernail have gone through the clear coat; those need touch-up or paint, and we'll tell you before we start."]],
  },
  {
    slug: "ceramic-coating", no: "02", name: "Ceramic coating", price: "₹32,000", days: "3 days", gu: [62, 94], photo: p.tall,
    line: "A 9H ceramic in two layers over a two-stage correction, with a 3-year warranty.",
    lead: "A ceramic coating bonds to the clear coat and forms a hard, slick glass layer. Water beads and rolls off, dirt struggles to stick, and the gloss of a fresh correction is locked in for years. We apply two layers in a dust-free bay and cure them under infrared lamps.",
    layers: [["Ceramic", "2 layers, 9H hardness"], ["Clear coat", "Corrected first"], ["Base colour", "Protected"], ["Metal", "Protected"]],
    includes: ["Two-stage paint correction", "9H ceramic, two layers", "Wheels and glass coated", "3-year warranty with yearly inspection"],
    steps: [["Correct", "Two-stage machine polish."], ["Prepare", "Panel wipe so the coating bonds."], ["Coat", "Two layers in a dust-free bay."], ["Cure", "Infrared curing, then a final inspection."]],
    faq: [["When can I wash the car?", "Wait 7 days for the coating to fully cure. Then use a pH-neutral shampoo and the two-bucket method."], ["Does a coating stop scratches?", "It resists light marring and wash swirls. It won't stop a key or a stone; that's what PPF is for."]],
  },
  {
    slug: "paint-protection-film", no: "03", name: "Paint protection film", price: "₹1.6 L", days: "5 days", gu: [66, 92], photo: p.gallery[3],
    line: "Self-healing TPU film over the whole car, with wrapped edges and a 10-year warranty.",
    lead: "PPF is a clear, flexible urethane film that takes the stone chips, scratches and bird droppings so your paint doesn't. Light scratches heal themselves in the sun. We cut each panel's pattern and wrap the edges so the film is invisible from a step away.",
    layers: [["TPU film", "Self-healing, hydrophobic top coat"], ["Clear coat", "Corrected first"], ["Base colour", "Protected from chips"], ["Metal", "Protected"]],
    includes: ["Paint correction before film", "Self-healing TPU film, gloss or matte", "Wrapped edges, minimal seams", "10-year warranty against yellowing and peeling"],
    steps: [["Correct", "Paint polished; film locks in what's under it."], ["Pattern", "Each panel's film cut to pattern."], ["Install", "Film laid, edges wrapped by hand."], ["Settle", "Two days indoors to settle, then inspection."]],
    faq: [["Can I see the film?", "From a step away, no. Up close you may spot an edge in places we can't wrap."], ["Can I ceramic-coat over PPF?", "Yes. It makes the film easier to clean; ask for it with your booking."]],
  },
  {
    slug: "interior-detailing", no: "04", name: "Interior detailing", price: "₹6,500", days: "1 day", gu: [0, 0], photo: p.gallery[0],
    line: "Steam, extraction and leather care for a cabin that looks, feels and smells new.",
    lead: "We take the cabin apart in the right order: vacuum and compressed air in the seams, steam on hard surfaces, hot-water extraction for fabric and carpets, and a pH-balanced clean and conditioner for leather, finished with a UV protectant on the dashboard.",
    layers: [["Leather", "Cleaned and conditioned"], ["Fabric", "Hot-water extraction"], ["Plastics", "Steamed, UV protected"], ["Glass", "Streak-free, inside"]],
    includes: ["Vents, seams and rails air-blown and vacuumed", "Steam cleaning of hard surfaces", "Extraction of seats and carpets", "Leather cleaned and conditioned"],
    steps: [["Strip", "Mats out, loose items bagged and labelled."], ["Clean", "Air, vacuum, steam and extraction."], ["Treat", "Leather and plastics conditioned."], ["Dry", "Fans and dehumidifier so nothing smells damp."]],
    faq: [["Can you remove smells?", "Most, yes: smoke and spills respond to extraction and an ozone treatment. We'll tell you honestly if a smell is in the foam itself."], ["Is it safe for Alcantara?", "Yes, with a dedicated cleaner and soft brushes."]],
  },
  {
    slug: "maintenance-wash", no: "05", name: "Maintenance wash", price: "₹1,299 / month", days: "2 hours", gu: [84, 92], photo: p.s.detailing,
    line: "A monthly hand wash with a ceramic top-up spray that keeps your warranty active.",
    lead: "Most swirls are put in by washing. Our maintenance wash uses snow foam, the two-bucket method and fresh microfibre, then tops up the ceramic layer with a spray sealant, so the gloss you paid for stays and your coating warranty stays valid.",
    layers: [["Top-up", "Ceramic spray sealant"], ["Ceramic", "Inspected, kept active"], ["Clear coat", "Never touched by a brush"], ["Metal", "Protected"]],
    includes: ["Snow foam pre-wash", "Two-bucket hand wash with fresh microfibre", "Ceramic top-up spray", "Coating inspection logged for warranty"],
    steps: [["Foam", "Snow foam lifts grit before any touch."], ["Wash", "Two buckets, fresh microfibre, top to bottom."], ["Dry", "Filtered air and plush towels."], ["Top up", "Ceramic spray and a quick inspection."]],
    faq: [["Do I need a coating to join?", "No, but the plan is designed for coated cars and keeps coating warranties active."], ["Can I use an automatic car wash between visits?", "Avoid brush washes; they cause swirls. A touchless wash now and then is fine."]],
  },
];

export const compare: [string, string, string, string][] = [
  ["Lasts", "4–6 weeks", "4–6 months", "2–5 years"],
  ["Gloss boost", "Good", "Very good", "Extreme"],
  ["Water beading", "Fair", "Good", "Extreme"],
  ["Scratch resistance", "None", "Light", "9H hardness"],
  ["Price from", "₹1,499", "₹4,999", "₹18,999"],
];

export const team = [
  { n: "Sai Kiran Reddy", r: "Founder · paint correction", photo: p.team[2] },
  { n: "Imran Qureshi", r: "Coatings & PPF lead", photo: p.team[1] },
];

export const faq: Record<string, [string, string][]> = {
  "Aftercare": [
    ["When can I wash my car after a ceramic coat?", "Wait 7 days for the coating to fully cure. After that, use a pH-neutral shampoo and the two-bucket method."],
    ["Can I use an automatic car wash?", "Avoid brush washes; they cause swirls. Touchless washes are fine occasionally, but hand washing keeps the gloss longest."],
    ["Do you offer maintenance washes?", "Yes. Our monthly maintenance wash with a ceramic top-up spray is ₹1,299 and keeps your warranty active."],
  ],
  "Booking": [
    ["How long will you keep my car?", "From one day for a paint correction to five days for full-body PPF. We give you a pick-up time when you book."],
    ["Do I pay an advance?", "Ceramic and PPF bookings need a 25% advance to hold the bay. Everything else is paid on collection."],
  ],
  "Warranty": [
    ["What does the ceramic warranty cover?", "Loss of gloss and hydrophobic behaviour within 3 years, as long as the car has a yearly inspection with us."],
    ["What does the PPF warranty cover?", "Yellowing, cracking, bubbling and peeling for 10 years. It doesn't cover damage from accidents."],
  ],
};
