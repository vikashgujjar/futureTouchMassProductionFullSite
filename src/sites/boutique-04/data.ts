import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Vivaah Bridal House: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("boutique-04");
export const to = sitePaths("boutique-04");

export const info: SiteInfo = {
  business: "Vivaah Bridal House",
  legalName: "Vivaah Bridal House",
  industry: "boutiques",
  address: "Road No. 10, Banjara Hills, Hyderabad 500034",
  city: "Hyderabad",
  phone: "040 6655 4433",
  email: "brides@vivaahbridal.in",
  hours: [["Mon – Sat", "11 am – 8 pm"], ["Sunday", "By appointment"], ["Bridal suite", "Appointments only"]],
  updated: "1 December 2026",
  deposit: "Custom bridal couture needs a 50% advance once your design is approved; the balance is due before the final fitting.",
};

export const links = [
  { label: "The bridal house", href: to.services, key: "services" },
  { label: "Our story", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Book an appointment", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  from: string;
  insert: string;
  photo: PhotoData;
  line: string;
  lead: string;
  details: [string, string][];
  months: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "bridal-lehengas",
    name: "Bridal lehengas",
    from: "from ₹2.8 L",
    insert: "The ceremony",
    photo: p.s.ethnic,
    line: "Hand-embroidered zardozi, dabka and resham, made to you over three fittings.",
    lead: "Every Vivaah lehenga is designed from your story: your nani's colours, your mother's jewellery, your own ideas. We sketch, sample the embroidery, fit a muslin toile, and finish with three fittings and a draping artist on the morning itself.",
    details: [["Embroidery", "Zardozi, dabka, resham, by hand"], ["Fittings", "Three, all included"], ["Begin", "6–8 months before"], ["Draping", "On the wedding morning"]],
    months: [["6 months", "First consultation, mood board and colour story."], ["5 months", "Fabric approval and embroidery sampling."], ["3 months", "First fitting on a toile, adjusted to your posture."], ["6 weeks", "Second fitting with embroidery in place."], ["2 weeks", "Final fitting, dupatta draping and accessories."]],
    faq: [
      ["What's the price range?", "Bridal lehengas start at ₹2.8 lakh; couture pieces are quoted after the design consultation."],
      ["Can you use my mother's lehenga or jewellery?", "Yes. We can rework heirloom fabric and design around family jewellery."],
    ],
  },
  {
    slug: "reception-gowns",
    name: "Reception gowns",
    from: "from ₹1.6 L",
    insert: "The reception",
    photo: p.s.dresses,
    line: "Tulle, crystal and couture corsetry, for the evening after.",
    lead: "For the reception, a change of mood: structured corsetry, layers of tulle, hand-set crystals and saree gowns that let you dance. Designed alongside your lehenga so the two feel like one story.",
    details: [["Fabrics", "Tulle, satin, organza"], ["Finish", "Hand-set crystals"], ["Fittings", "Two, included"], ["Begin", "3–4 months before"]],
    months: [["4 months", "Silhouette and fabric."], ["3 months", "Corset fitting."], ["6 weeks", "Second fitting with crystals."], ["2 weeks", "Final fitting."]],
    faq: [
      ["Can I dance in it?", "Yes. We fit gowns for movement, with a bustle or detachable train if you like."],
      ["Do you make saree gowns?", "Yes, pre-draped with a hidden zip, so they go on in seconds."],
    ],
  },
  {
    slug: "bridal-jewellery",
    name: "Bridal jewellery",
    from: "from ₹85,000",
    insert: "The finishing",
    photo: p.gallery[2],
    line: "Polki, jadau and temple sets, matched to your lehenga.",
    lead: "Our jewellery room carries polki, jadau and temple sets chosen to sit with Vivaah lehengas, and our stylists match necklines and colours at your fittings. Every piece is clearly labelled with its metal and stones.",
    details: [["Styles", "Polki, jadau, temple"], ["Matched", "At your fittings"], ["Labelled", "Metal and stones on every tag"], ["Rental", "Not offered"]],
    months: [["3 months", "Choose a set at your first fitting."], ["6 weeks", "Try it with embroidery in place."], ["2 weeks", "Final styling with the dupatta."]],
    faq: [
      ["Is the jewellery real gold?", "Each piece is labelled with its metal: some sets are gold, others gold-plated silver. Ask and we'll show you the certificate."],
      ["Can I return jewellery?", "Unworn jewellery can be exchanged within 7 days; earrings can't be returned."],
    ],
  },
  {
    slug: "trousseau-styling",
    name: "Trousseau styling",
    from: "Quoted after consultation",
    insert: "Every function",
    photo: p.tall,
    line: "Mehendi, sangeet, reception and honeymoon, coordinated as one story.",
    lead: "We plan every function as part of one colour story: mehendi greens, sangeet brights, the wedding red and the reception's evening tones, then the honeymoon wardrobe. Up to three family members can join each appointment.",
    details: [["Functions", "Four or more"], ["Palette", "One story, many moods"], ["Family", "Up to 3 at each visit"], ["Honeymoon", "Packed and labelled"]],
    months: [["6 months", "Map every function."], ["5 months", "Colour story and sketches."], ["3 months", "Grouped fittings."], ["Wedding week", "Steamed, packed, delivered."]],
    faq: [
      ["How many outfits is a trousseau?", "Usually six to twelve, but we plan to your functions and budget."],
      ["Can you style the bridesmaids?", "Yes, to match your colour story."],
    ],
  },
  {
    slug: "groom-and-family",
    name: "Groom & family",
    from: "Sherwanis from ₹65,000",
    insert: "The baraat",
    photo: p.gallery[1],
    line: "Sherwanis and family outfits coordinated to the bride's colours.",
    lead: "The groom's sherwani, the mothers' sarees and the siblings' sets, all coordinated to the bride's colour story so the photographs look like one wedding. Made to measure, with fittings timed alongside the bride's.",
    details: [["Groom", "Sherwani, bandhgala, safa"], ["Family", "Sarees, lehengas, kurtas"], ["Coordinated", "To the bride's palette"], ["Fittings", "Timed with the bride's"]],
    months: [["4 months", "Measurements and sketches."], ["2 months", "First fitting."], ["2 weeks", "Final fitting."]],
    faq: [
      ["Do you do the groom's outfit too?", "Yes. We coordinate sherwanis and family outfits to the bride's colour story."],
      ["How many family members can you dress?", "As many as you like; we'll schedule grouped fittings."],
    ],
  },
];

export const stylists = [
  { n: "Meenakshi Rao", r: "Founder & head designer", photo: p.team[0] },
  { n: "Aditi Varma", r: "Bridal stylist", photo: p.team[1] },
];

export const words: [string, string] = ["They listened to every little thing — my nani's colours, my mother's jewellery, my own crazy ideas — and made it one lehenga. I cried at the final fitting.", "Sanjana Reddy, married February 2026"];

export const faq: Record<string, [string, string][]> = {
  "Appointments": [
    ["Can my family come to the appointment?", "Of course. Our private suite seats up to six, with chai and mithai while you try on."],
    ["Is the first appointment free?", "Yes, the two-hour first consultation is complimentary."],
    ["How early should I start?", "Six to eight months before the wedding for fully custom couture."],
  ],
  "Pricing & payment": [
    ["What's the price range?", "Bridal lehengas start at ₹2.8 lakh, reception gowns at ₹1.6 lakh and bridal jewellery at ₹85,000."],
    ["How do payments work?", "A 50% advance once your design is approved, and the balance before your final fitting."],
  ],
  "Fittings & delivery": [
    ["Are alterations included?", "All three fittings and any alterations until the wedding day are included."],
    ["Do you deliver?", "Yes. Your outfits are steamed, packed in muslin and delivered in wedding week, with a draping artist on the morning."],
  ],
};
