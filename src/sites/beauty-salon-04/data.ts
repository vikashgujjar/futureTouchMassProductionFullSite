import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Aurelia Bridal Atelier: the business behind the website. Shared facts with its landing page, kept here so the website never
   depends on the landing page's code. */

export const p = getPhotos("beauty-salon-04");
export const to = sitePaths("beauty-salon-04");

type Pack = {
  slug: string;
  name: string;
  price: string;
  photo: PhotoData;
  tagline: string;
  intro: string;
  events: string;
  includes: string[];
  schedule: [string, string, string][];
  looks: [string, string][];
  faq: [string, string][];
};

export const info: SiteInfo = {
  business: "Aurelia Bridal Atelier",
  legalName: "Aurelia Bridal Atelier LLP",
  industry: "beauty-salons",
  address: "C-Scheme, Prithviraj Road, Jaipur 302001",
  city: "Jaipur",
  phone: "+91 98290 12345",
  email: "hello@aureliabridal.in",
  hours: [["Monday – Saturday", "11 am – 7 pm, by appointment"], ["Sunday", "Reserved for weddings"]],
  updated: "1 December 2026",
  deposit: "Bridal dates are reserved with a non-refundable retainer of 30% of the package price once you accept your quote. The balance is due a week before the first function.",
};

export const links = [
  { label: "Services & prices", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export const packages = [
  { slug: "engagement-roka", name: "Engagement & Roka", price: "₹18,000", items: ["HD makeup & hair", "Draping assistance", "Touch-up kit"], featured: false },
  { slug: "wedding-day", name: "The Wedding Day", price: "₹45,000", items: ["Two trials at the atelier", "Airbrush makeup & bridal hair", "Dupatta & jewellery setting", "Artist on-site for 6 hours"], featured: true },
  { slug: "full-trousseau", name: "Full Trousseau", price: "₹1,20,000", items: ["Mehendi, sangeet, wedding & reception", "Family makeup for 4", "Pre-bridal skin programme"], featured: false },
];

export const journey = [
  { t: "The consultation", d: "Over chai at the atelier we talk about your outfits, venues, skin and the feeling you want to carry through the day.", photo: p.s.skin },
  { t: "The trial", d: "Two full trials, photographed in daylight and flash, so there are no surprises on the morning itself.", photo: p.s.bridal },
  { t: "The morning", d: "Your artist arrives three hours early with a calm, quiet kit — and a playlist if you'd like one.", photo: p.s.hair },
  { t: "The reception", d: "A fresh look for the evening: softer eyes, a new hairstyle and long-wear lips that survive the dance floor.", photo: p.s.color },
];

export const extra = {
  "engagement-roka": {
    photo: p.s.skin,
    tagline: "For the first celebration",
    intro: "Your engagement or roka is often the first time both families see you dressed for the wedding season. We keep it fresh and light: dewy skin, soft eyes and hair that stays put through the ring ceremony and the photographs that follow.",
    events: "One event, up to 5 hours",
    schedule: [["2:00 pm", "Artist arrives", "Kit set up by a window; skin prep and a cup of chai."], ["2:30 pm", "Skin & base", "Hydrating prep, HD base, gentle contour."], ["3:30 pm", "Eyes, lips & hair", "Soft eyes, long-wear lips, hair styled to your outfit."], ["4:30 pm", "Draping", "Saree or lehenga dupatta pinned, jewellery set."], ["5:00 pm", "Ready for photographs", "Touch-up kit handed over with a blotting routine."]],
    looks: [["Dewy & fresh", "Glowing skin, peach cheeks, a sheer gloss."], ["Soft glam", "Defined lashes, rosewood lips, sculpted base."]],
    faq: [["Is a trial included?", "Not in this package. You can add a trial for ₹6,000, deducted if you book the Wedding Day later."], ["Can my sister get ready with me?", "Yes, add a guest look for ₹6,500."]],
  },
  "wedding-day": {
    photo: p.s.bridal,
    tagline: "Our most loved package",
    intro: "The wedding morning is the one we plan most carefully. Two trials at the atelier set every detail in advance, so on the day there are no decisions left: just a calm room, a quiet kit and an artist who stays for six hours, through the pheras and the first photographs.",
    events: "Wedding ceremony, artist on-site 6 hours",
    schedule: [["5:00 am", "Artist arrives", "Three hours before the first photograph, with a touch-up artist."], ["5:30 am", "Skin ritual", "Cold globes, hydration layers, primer chosen at the trial."], ["6:30 am", "Airbrush base & eyes", "Long-wear airbrush, bridal eyes, lashes."], ["7:30 am", "Bridal hair", "Bun or braid set with flowers and maang tikka."], ["8:15 am", "Dupatta & jewellery", "Dupatta pinned in three places, nath and haathphool set."], ["11:00 am", "Touch-ups", "Through the pheras, the vidaai and the family portraits."]],
    looks: [["Classic Rajput", "Deep red lip, kohl-rimmed eyes, a full bun with gajra."], ["Modern minimal", "Skin-first glow, brown smoky eye, soft waves."], ["Golden hour", "Bronzed skin, gold lid, a sleek low bun."]],
    faq: [["How far apart are the two trials?", "Usually three months and four weeks before the wedding, so we can adjust for any changes in skin or outfit."], ["What if the muhurat is very early?", "We've started at 2 am. We'll plan backwards from the first photograph."]],
  },
  "full-trousseau": {
    photo: p.s.hair,
    tagline: "Every function, one artist",
    intro: "From mehendi to reception, one lead artist plans all your looks as a set, so they build across the celebrations instead of repeating. The package includes four family members and a four-week pre-bridal skin programme at the atelier.",
    events: "Mehendi, sangeet, wedding & reception",
    schedule: [["Day 1", "Mehendi", "Fresh, playful look; flowers in the hair; waterproof everything."], ["Day 2", "Sangeet", "Statement eyes and dance-proof hair for a long night."], ["Day 3", "Wedding", "The full Wedding Day service, with two trials beforehand."], ["Day 4", "Reception", "Softer eyes, a new hairstyle, long-wear lips."]],
    looks: [["Mehendi", "Marigold tones, glossy lids, braids with fresh flowers."], ["Sangeet", "Shimmer, sharp liner, a high glam ponytail."], ["Reception", "Rose-gold, soft waves, a satin finish."]],
    faq: [["Who are the four family members?", "Anyone you choose: usually mothers, sisters or the groom's family. Extra guests are ₹6,500 each."], ["What is the skin programme?", "Four weekly facials at the atelier and a home routine, starting a month before the first function."]],
  },
  "family-guests": {
    photo: p.team[1],
    tagline: "For everyone around the bride",
    intro: "Mothers, sisters, bridesmaids and the groom's family, styled by our second team so the bride's artist can stay with her. Book alongside any bridal package, or on its own for guests at a wedding.",
    events: "Per person, any function",
    schedule: [["–3 hrs", "Team arrives", "A second artist and assistant set up in a separate room."], ["–2½ hrs", "Mothers first", "Elders are styled first, so they can sit and rest."], ["–1½ hrs", "Sisters & friends", "Groups of two, about 45 minutes each."], ["–30 min", "Final touches", "Dupattas pinned and everyone photographed together."]],
    looks: [["Elegant", "Soft definition, a polished bun, comfortable for long hours."], ["Party glam", "Brighter eyes and a statement lip for the younger crowd."]],
    faq: [["Is there a minimum number of guests?", "Four guests for a separate team; fewer can share the bride's artist when time allows."], ["Do you style men?", "Yes: grooming, hair and a light skin finish for the groom and family."]],
  },
} satisfies Record<string, Omit<Pack, "slug" | "name" | "price" | "includes">>;

export const all: Pack[] = [
  ...packages.map((pk) => ({ slug: pk.slug, name: pk.name, price: pk.price, includes: pk.items, ...extra[pk.slug as keyof typeof extra] })),
  { slug: "family-guests", name: "Family & Guests", price: "₹6,500 each", includes: ["HD makeup & hairstyling", "Saree or dupatta draping", "Separate artist team", "Lashes included"], ...extra["family-guests"] },
];

export const venues = ["Udaipur", "Jaipur", "Jodhpur", "Jaisalmer", "Pushkar", "Goa", "Alibaug", "Mussoorie", "Dubai", "Muscat"];

export const compare: [string, boolean[]][] = [
  ["HD or airbrush makeup", [true, true, true, true]],
  ["Bridal hairstyling", [true, true, true, true]],
  ["Draping & jewellery setting", [true, true, true, true]],
  ["Trials at the atelier", [false, true, true, false]],
  ["Artist stays on-site", [false, true, true, false]],
  ["Multiple functions", [false, false, true, false]],
  ["Pre-bridal skin programme", [false, false, true, false]],
];

export const demand = [3, 2, 1, 1, 1, 1, 1, 1, 2, 3, 3, 3];

export const faqs: Record<string, [string, string][]> = {
  Booking: [
    ["How early should I book?", "Most brides book 6–9 months ahead. Winter dates from November to February fill first."],
    ["How do I reserve my date?", "With a 30% retainer once you've seen your quote. The balance is due a week before the first function."],
    ["Can I change my date?", "Once, free of charge, if we're available on the new date. Your retainer moves with you."],
  ],
  Trials: [
    ["How many trials do I get?", "Two with the Wedding Day and Full Trousseau packages; trials can be added to any other package."],
    ["What should I bring to my trial?", "Photos of your outfit and jewellery, and your dupatta if you have it. Wear a button-down top."],
  ],
  "On the day": [
    ["When will my artist arrive?", "Three hours before your first photograph, with a touch-up artist for the Wedding Day package."],
    ["Will my makeup last?", "We use long-wear, sweat-resistant products tested on your skin at the trial, and stay to touch up."],
  ],
  Travel: [
    ["Do you travel for destination weddings?", "Yes, across India and to the Middle East. Travel and stay are billed at cost, with a flat destination fee."],
    ["Is travel within Jaipur included?", "Yes, anywhere within the city limits."],
  ],
};

export const services = all;
export type Service = Pack;

export const team = [
  { name: "Devika Shekhawat", role: "Founder & lead artist" },
  { name: "Ananya Mathur", role: "Senior artist, hair" },
  { name: "Ruhi Bhatia", role: "Senior artist, skin" },
];

export const brides = ["Priya · Udaipur", "Nandini · Jaipur", "Aisha · Goa", "Kavya · Jodhpur", "Simran · Delhi", "Tara · Pushkar"];

export const reviews = [
  { q: "Devika read my face better than I did. Eleven hours, three ceremonies, and not one touch-up I had to ask for.", n: "Nandini R.", w: "Jaipur, February 2026" },
  { q: "They planned all four looks as a set. Every photograph from the week feels like one story.", n: "Kavya S.", w: "Jodhpur, December 2025" },
  { q: "Our mothers were ready first and calm, which made the whole morning calm. That is the real luxury.", n: "Aisha M.", w: "Goa, January 2026" },
];
