import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* The Barber Guild: the business behind the website. Shared facts with its landing page, kept here so the website never
   depends on the landing page's code. */

export const p = getPhotos("beauty-salon-06");
export const to = sitePaths("beauty-salon-06");

type Ticket = {
  slug: string;
  name: string;
  price: string;
  minutes: number;
  photo: PhotoData;
  line: string;
  notes: string;
  steps: [string, string, string][];
  get: string[];
  home: string[];
  faq: [string, string][];
};

export const info: SiteInfo = {
  business: "The Barber Guild",
  legalName: "The Barber Guild Grooming LLP",
  industry: "beauty-salons",
  address: "Road No. 12, Banjara Hills, Hyderabad 500034",
  city: "Hyderabad",
  phone: "+91 40 2345 6789",
  email: "chair@thebarberguild.in",
  hours: [["Monday – Saturday", "09:00 – 21:00"], ["Sunday", "10:00 – 16:00"]],
  updated: "1 December 2026",
  deposit: "We don't take deposits. Walk-ins are welcome; a booked chair is held for 10 minutes after your appointment time.",
};

export const links = [
  { label: "Price board", href: to.services, key: "services" },
  { label: "Our history", href: to.about, key: "about" },
  { label: "Questions", href: to.faq, key: "faq" },
  { label: "Visit", href: to.contact, key: "contact" },
];

export const prices: [string, string, string?][] = [
  ["Classic scissor cut", "₹450", "classic-cut"],
  ["Skin fade", "₹550", "skin-fade"],
  ["Hot towel shave", "₹400", "hot-towel-shave"],
  ["Beard sculpt & line-up", "₹350", "beard-sculpt"],
  ["The Guild (cut + shave + facial)", "₹1,250", "the-guild"],
  ["Father & son", "₹750"],
  ["Grey blending", "₹900"],
  ["Head & shoulder massage", "₹500"],
];

export const tickets: Ticket[] = [
  {
    slug: "classic-cut", name: "Classic scissor cut", price: "₹450", minutes: 35, photo: p.s.hair,
    line: "Short back and sides, a side part, done entirely with scissors and comb.",
    notes: "The cut the shop was built on. No clippers unless you ask: the back and sides are tapered with scissor-over-comb, the top is cut to fall where your hair parts naturally. Finished with a neck shave and a little pomade.",
    steps: [["0 – 5", "Consult", "How short, which side, and how you comb it at home."], ["5 – 10", "Wash", "A quick wash and a cold rinse at the basin."], ["10 – 30", "The cut", "Scissor-over-comb taper, then the top."], ["30 – 35", "Neck shave", "Hot lather, straight razor, a splash of bay rum."]],
    get: ["Consultation", "Wash", "Scissor cut", "Straight-razor neck shave", "Pomade finish"],
    home: ["Comb in a little pomade while hair is damp", "Back in 3–4 weeks to keep the taper clean", "Wash with cool water"],
    faq: [["Can I ask for clippers on the sides?", "Of course. Ask for a clipper taper and we'll blend it into the scissor work on top."], ["Do you cut children's hair?", "Yes, from age three. Kids under 10 cut free on Sundays with a parent's shave."]],
  },
  {
    slug: "skin-fade", name: "Skin fade", price: "₹550", minutes: 45, photo: p.gallery[0],
    line: "Down to the skin at the bottom, blended seamlessly into length on top.",
    notes: "Zaid's speciality. We map where the fade starts (low, mid or high) against your head shape, then blend from bare skin up through four guard lengths. The line-up is finished with a straight razor for edges that stay sharp for a week.",
    steps: [["0 – 5", "Mapping", "We mark where the fade begins: low, mid or high."], ["5 – 25", "Clippers", "Bare skin up through guards #0.5 to #3."], ["25 – 40", "Blend & top", "Detail blending, then the top cut with scissors."], ["40 – 45", "Line-up", "Straight-razor edges, hot towel, tonic."]],
    get: ["Fade mapping", "Clipper fade", "Scissor top", "Razor line-up", "Hot towel and tonic"],
    home: ["A fade looks its sharpest for 10–14 days", "Book every 2–3 weeks to keep it crisp", "Moisturise the scalp; bare skin dries out"],
    faq: [["Which fade height suits me?", "A low fade is safest for most head shapes. We'll show you in the mirror before we start."], ["Can you add a design?", "Simple parts and lines, yes, for ₹100 extra."]],
  },
  {
    slug: "hot-towel-shave", name: "Hot towel shave", price: "₹400", minutes: 45, photo: p.s.spa,
    line: "Forty-five minutes, two hot towels, one straight razor and no hurry at all.",
    notes: "Our most requested service since the day we opened. Eucalyptus-steamed towels soften the beard, the lather is whipped by hand from sandalwood soap, and the shave is done in two passes with a fresh blade. It ends with an alum block and a cold towel.",
    steps: [["0 – 8", "Hot towel", "Eucalyptus-steamed towels to open the pores."], ["8 – 18", "Lather", "Badger brush and sandalwood soap, by hand."], ["18 – 36", "The razor", "Two passes: with the grain, then across."], ["36 – 45", "Cold finish", "Alum block, cold towel and a bay rum splash."]],
    get: ["Two hot towels", "Pre-shave oil", "Hand-whipped lather", "Two-pass straight-razor shave", "Alum, cold towel and aftershave balm"],
    home: ["Skip aftershave with alcohol for a day", "Moisturise morning and night", "Exfoliate gently twice a week to avoid ingrowns"],
    faq: [["Is a fresh blade used every time?", "Always. Every shave starts with a new blade, opened in front of you."], ["I have sensitive skin. Is that OK?", "Yes. We'll do a single pass with the grain and use an unscented balm."]],
  },
  {
    slug: "beard-sculpt", name: "Beard sculpt & line-up", price: "₹350", minutes: 30, photo: p.s.skin,
    line: "A beard shaped to your jaw, with cheek and neck lines cut by razor.",
    notes: "Imran shapes the beard to your jawline rather than to a template: fuller at the chin for a round face, tighter at the cheeks for a long one. The neckline sits a finger above the Adam's apple, and the cheek line is set with a straight razor.",
    steps: [["0 – 5", "Shape", "We look at your jaw and agree the outline."], ["5 – 20", "Trim", "Clippers and scissors to shape and even the length."], ["20 – 27", "Lines", "Hot lather and razor for the cheek and neck lines."], ["27 – 30", "Oil", "Beard oil and a comb-through."]],
    get: ["Shape consultation", "Trim and taper", "Razor cheek and neck lines", "Hot towel", "Beard oil"],
    home: ["Beard oil every morning, 3–4 drops", "Comb, don't brush, when wet", "Book a line-up every 2 weeks"],
    faq: [["Can you help me grow a beard out?", "Yes. Come every three weeks and we'll shape it at each stage so it never looks untidy."], ["Do you dye beards?", "Yes, grey blending for beards is ₹500 and takes 20 minutes."]],
  },
  {
    slug: "the-guild", name: "The Guild", price: "₹1,250", minutes: 90, photo: p.about,
    line: "Cut, hot towel shave and a facial: the whole afternoon, done properly.",
    notes: "The full treatment, in Ustad Rafiq's chair if you book ahead. A haircut of your choice, the hot towel shave, a clay facial with a steam towel, and a head and shoulder massage to finish. Tea or coffee is on the house.",
    steps: [["0 – 35", "The cut", "Classic or fade, your choice."], ["35 – 65", "The shave", "The full hot towel ritual."], ["65 – 80", "Facial", "Clay mask under a steam towel."], ["80 – 90", "Massage", "Head and shoulders, then a cold towel."]],
    get: ["Haircut of your choice", "Hot towel shave", "Clay facial", "Head and shoulder massage", "Tea or coffee"],
    home: ["Drink water; the facial draws moisture out", "Moisturise before bed", "Book the next one for a special occasion"],
    faq: [["Can I book Ustad Rafiq?", "Yes, Tuesdays to Saturdays. Book at least a week ahead."], ["Is it a good gift?", "Our most popular gift voucher. Valid for 12 months."]],
  },
];

export const ledger = [
  ["12 Mar 1987", "Shop opens in Abids. Two chairs, one borrowed razor kit.", "R. Khan", "₹6"],
  ["04 Jun 1993", "First regular to bring his son. Father & son price begins.", "R. Khan", "₹15"],
  ["20 Jan 1999", "Move to Road No. 12, Banjara Hills. Pole goes up.", "R. Khan", "₹25"],
  ["01 Aug 2004", "Imran takes the second chair.", "I. Khan", "₹40"],
  ["15 Sep 2011", "Hot towel beard ritual added to the board.", "I. Khan", "₹150"],
  ["03 Feb 2024", "Zaid joins. Skin fades and online booking.", "Z. Khan", "₹550"],
];

export const guards = [
  ["#0", "Bare skin", 0],
  ["#0.5", "1.5 mm", 1.5],
  ["#1", "3 mm", 3],
  ["#2", "6 mm", 6],
  ["#3", "10 mm", 10],
  ["#4", "13 mm", 13],
] as const;

export const faq: Record<string, [string, string][]> = {
  "The chair": [
    ["Do I need to book?", "No. Walk-ins are always welcome. Weekday waits are under 15 minutes; on weekends, booking skips the bench."],
    ["Can I choose my barber?", "Yes, when you book. Walk-ins get the next free chair."],
    ["What if I'm late?", "We hold a booked chair for 10 minutes, then it goes to the bench."],
  ],
  "The shave": [
    ["Is a new blade used every time?", "Always, opened in front of you."],
    ["Can I get a shave with sensitive skin?", "Yes. We'll do a single pass with the grain and use an unscented balm."],
  ],
  "Kids & families": [
    ["From what age do you cut kids' hair?", "From three. We have a booster seat and a lot of patience."],
    ["What's the Sunday offer?", "Kids under 10 cut free on Sundays when a parent books a shave."],
  ],
  Paying: [
    ["How can I pay?", "Cash, card or UPI. Prices include GST."],
    ["Do you sell gift vouchers?", "Yes, for any service, valid for 12 months. The Guild is the most popular."],
  ],
};

export const services = tickets;
export type Service = Ticket;

export const barbers = [
  { name: "Ustad Rafiq Khan", chair: "Chair 1 · since 1987", bio: "Still takes Tuesday to Saturday mornings. Will tell you about the 1987 price if you ask." },
  { name: "Imran Khan", chair: "Chair 2 · since 2004", bio: "The beard man. Introduced the hot towel ritual and the sandalwood lather." },
  { name: "Zaid Khan", chair: "Chair 3 · since 2024", bio: "Fades, tapers and the shop's first booking system. Learned the razor from his grandfather." },
];

export const reviews = [
  { q: "My father brought me here in 1996. I bring my son now. Same chair, same towel, same jokes.", n: "Syed A.", s: "Father & son" },
  { q: "Best hot towel shave in Hyderabad. Imran opens a fresh blade in front of you every time.", n: "Karthik R.", s: "Hot towel shave" },
  { q: "Zaid's fade lasted a clean three weeks. Booked online, no bench, out in forty-five minutes.", n: "Rohan V.", s: "Skin fade" },
];
