import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Heritage Restorations: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("auto-workshop-05");
export const to = sitePaths("auto-workshop-05");

export const info: SiteInfo = {
  business: "Heritage Restorations",
  legalName: "Basu & Sons Heritage Restorations",
  industry: "car-workshops",
  address: "17/2 Topsia Road South, Kolkata 700046",
  city: "Kolkata",
  phone: "+91 33 4006 1988",
  email: "workshop@heritagerestorations.in",
  hours: [["Workshop visits", "Tue – Sat, 11 am – 5 pm, by appointment"], ["Letters & calls", "Answered within the week"]],
  updated: "1 December 2026",
  deposit: "Restorations are billed in stages: an assessment fee, then monthly invoices for hours and parts as recorded in the ledger. Parts over ₹50,000 are paid for before they are ordered.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  room: string;
  name: string;
  span: string;
  photo: PhotoData;
  line: string;
  lead: string;
  placard: [string, string][];
  practice: string[];
  stages: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "full-restoration", room: "I", name: "Full restoration", span: "18 – 30 months", photo: p.hero,
    line: "A nut-and-bolt rebuild to the way the car left the factory, documented in three volumes.",
    lead: "A full restoration takes the car down to its last bolt and builds it back to how it left the factory, or to how its first owner specified it. It is slow work by design: every stage is researched, photographed and entered in the ledger, so the car's history is kept even as its rust is cut away.",
    placard: [["Duration", "18 – 30 months"], ["Hours", "1,800 – 3,500"], ["Records", "Three bound volumes"], ["Shakedown", "500 km before delivery"]],
    practice: ["Factory records and period photographs researched first", "Every part bagged, labelled and photographed", "Original parts kept and restored wherever they can be", "Monthly ledger pages and photographs sent to you"],
    stages: [["Assessment & research", "We source factory records, period photographs and owner history to establish exactly how your car left the factory."], ["Dismantling & cataloguing", "Every nut is bagged, labelled and photographed. Nothing is discarded without your approval."], ["Metalwork & body", "Hand-formed panels on an English wheel, lead loading where original, and media blasting to bare metal."], ["Mechanical rebuild", "Engines, gearboxes and axles rebuilt to factory tolerances with NOS or remanufactured parts."], ["Paint, trim & sign-off", "Period-correct paint codes, hand-finished leather and 500 km of shakedown driving before delivery."]],
    faq: [["Why does it take so long?", "Because research, parts sourcing and metalwork can't be hurried. We'd rather tell you two years honestly than promise one."], ["Can I visit during the work?", "Yes, by appointment. Many owners come every month to see the progress."]],
  },
  {
    slug: "metalwork-coachwork", room: "II", name: "Metalwork & coachwork", span: "4 – 8 months", photo: p.cta,
    line: "Panels formed by hand on the English wheel, lead loading where original.",
    lead: "Decades of Kolkata monsoons find every seam. We blast the shell to bare metal to see the truth, cut out what has gone, and form new steel by hand on the English wheel and planishing hammer, using lead where the factory did and modern filler nowhere it shouldn't be.",
    placard: [["Method", "English wheel & planishing"], ["Prep", "Media blasting to bare metal"], ["Filler", "Lead, where original"], ["Protection", "Epoxy primer, cavity wax"]],
    practice: ["Shell measured on a jig before and after", "Rust cut out, never covered", "Panel gaps set to factory figures", "Cavities waxed against the monsoon"],
    stages: [["Strip", "Shell stripped and blasted to bare metal."], ["Survey", "Measured on the jig; rot mapped and photographed."], ["Form", "New panels shaped by hand and let in."], ["Protect", "Epoxy primer and cavity wax throughout."]],
    faq: [["Do you replace whole panels?", "Only when the original can't be saved. We'd rather let in a repair than lose the factory steel."], ["Can you work on a car that has been badly repaired before?", "Often. Undoing old repairs is a large part of what we do."]],
  },
  {
    slug: "mechanical-rebuild", room: "III", name: "Mechanical rebuild", span: "3 – 5 months", photo: p.gallery[2],
    line: "Engines, gearboxes and axles rebuilt to factory tolerances.",
    lead: "Every mechanical assembly is stripped, measured against the factory manual and rebuilt: bores honed or sleeved, cranks ground, bearings and seals renewed, carburettors rebuilt and tuned. New old stock parts where they exist, carefully chosen remanufactured parts where they don't.",
    placard: [["Engines", "Measured, machined, rebuilt"], ["Parts", "NOS or remanufactured"], ["Fuel", "Carburettors rebuilt & tuned"], ["Testing", "Run-in on the stand"]],
    practice: ["Measurements recorded against the factory manual", "Machining done to factory tolerances", "Engine run in on the stand before fitting", "Brakes and steering renewed for modern roads"],
    stages: [["Strip", "Assembly dismantled and cleaned."], ["Measure", "Every wear surface measured and recorded."], ["Machine", "Bores, cranks and heads machined as needed."], ["Run in", "Rebuilt, run on the stand and tuned."]],
    faq: [["Can you make an old car more reliable without changing it?", "Yes: hidden upgrades like electronic ignition or better cooling, fitted so they can be removed. We'll always ask first."], ["Will it still be original?", "We keep the original engine and numbers. Any part we replace is kept and handed back to you."]],
  },
  {
    slug: "paint-trim", room: "IV", name: "Paint & trim", span: "2 – 3 months", photo: p.gallery[4],
    line: "Period-correct paint codes, hand-finished leather and brightwork restored.",
    lead: "Colour is researched like everything else: from paint chips found under trim, factory codes and period photographs. We spray in a booth and flat by hand, re-plate chrome and polish stainless, and the trimmer cuts leather, cloth and carpet to the original patterns.",
    placard: [["Paint", "Period-correct codes"], ["Finish", "Flatted and polished by hand"], ["Chrome", "Stripped and re-plated"], ["Trim", "Leather & cloth, original patterns"]],
    practice: ["Colour matched to chips found on the car", "Hand flatting between coats", "Chrome re-plated, not replaced", "Trim patterns taken from the original seats"],
    stages: [["Research", "Colour chips and codes found and matched."], ["Paint", "Primed, painted and hand flatted."], ["Brightwork", "Chrome and stainless restored."], ["Trim", "Seats, headlining and carpet cut and fitted."]],
    faq: [["Can I choose a different colour?", "You can; we'll record the original in the provenance file so the car's history isn't lost."], ["Can you save my original seats?", "Often. Leather can be cleaned, re-dyed and repaired; we replace only what can't be saved."]],
  },
  {
    slug: "provenance-research", room: "V", name: "Provenance research", span: "4 – 6 weeks", photo: p.gallery[3],
    line: "Factory records, registration history and the car's life, written up and bound.",
    lead: "Who ordered it, where it was sold, who drove it and what happened to it: a car's story is part of its value. We search factory records, transport department registers, period photographs and family archives, then write it up in a bound provenance file.",
    placard: [["Sources", "Factory, registry, family archives"], ["Output", "Bound provenance file"], ["Includes", "Copies of original documents"], ["Time", "4 – 6 weeks"]],
    practice: ["Chassis and engine numbers checked", "Registration history traced", "Period photographs and documents collected", "A written account of the car's life"],
    stages: [["Numbers", "Chassis, engine and body numbers read."], ["Records", "Factory and registration records requested."], ["Interviews", "Former owners and families traced where possible."], ["Bind", "The account written and bound with copies."]],
    faq: [["Can you research a car you aren't restoring?", "Yes. Provenance research is offered on its own."], ["What if the records are lost?", "We'll say so, and record what we could and couldn't confirm."]],
  },
];

export const exhibits: { photo: PhotoData; name: string; hours: number; note: string }[] = [
  { photo: p.gallery[0], name: "Cream coupé, 1950s", hours: 2300, note: "Returned to its original cream after three repaints." },
  { photo: p.gallery[3], name: "Chevrolet Impala", hours: 3050, note: "Interior re-trimmed to the original pattern." },
  { photo: p.gallery[4], name: "Two-tone saloon", hours: 1100, note: "Two-tone paint matched to chips found under the trim." },
];

export const volumes: [string, string][] = [
  ["The photographic log", "Every stage of strip-down and rebuild, a thousand images or more, bound and digital."],
  ["The ledger", "Parts, sources, hours and costs, line by line, in the order they happened."],
  ["The provenance file", "Registration history, original documents and a written account of the car's life."],
];

export const team = [
  { n: "Amitabha Basu", r: "Proprietor · second generation", photo: p.team[2] },
  { n: "Debashis Pal", r: "Master of the metal shop", photo: p.team[1] },
];

export const faq: Record<string, [string, string][]> = {
  "Beginning a restoration": [
    ["How do we begin?", "Write to us about your motorcar and its story. Mr. Basu will reply personally and arrange an assessment."],
    ["What does an assessment involve?", "Two days with the car: a survey of body, chassis and mechanicals, and a written report with an honest estimate of hours."],
  ],
  "Time & cost": [
    ["How much does a restoration cost?", "It depends on the car and its condition. Our assessment gives you a range in hours; you then see every hour and part in the monthly ledger."],
    ["Can the work be done in stages?", "Yes. Many owners restore mechanicals first and body later, as budget allows."],
  ],
  "Originality": [
    ["Will my car stay original?", "As original as it can safely be. Original parts are restored wherever possible, and every part replaced is kept and returned to you."],
    ["Do you make modifications?", "Only reversible ones, only with your approval, and always recorded in the ledger."],
  ],
};
