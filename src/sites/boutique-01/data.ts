import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Noor Couture: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("boutique-01");
export const to = sitePaths("boutique-01");

export const info: SiteInfo = {
  business: "Noor Couture",
  legalName: "Noor Couture",
  industry: "boutiques",
  address: "18 Lodhi Colony Market, New Delhi 110003",
  city: "New Delhi",
  phone: "+91 11 4150 2626",
  email: "atelier@noorcouture.in",
  hours: [["Tuesday – Sunday", "11 am – 7 pm"], ["Monday", "Closed"], ["Home fittings", "Delhi NCR, by appointment"]],
  updated: "1 December 2026",
  deposit: "Couture and made-to-order pieces need a 50% advance before fabric is cut; the balance is due before your final fitting.",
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
  look: string;
  from: string;
  weeks: string;
  cut: string;
  photo: PhotoData;
  line: string;
  lead: string;
  fabrics: [string, string, string][];
  steps: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "bridal-couture",
    name: "Bridal couture",
    look: "Look 11",
    from: "From ₹4,50,000",
    weeks: "12–16 weeks · 3 fittings",
    cut: "Lehenga · cut 3",
    photo: p.s.bridal,
    line: "Hand-beaded lehengas and ivory alternatives, drafted to you over three fittings.",
    lead: "Every bridal piece begins with a two-hour consultation over tea, then a sketch, a toile in muslin and three fittings. Our karigars bead and embroider by hand; a lehenga like Look 11 takes around 900 hours.",
    fabrics: [["Raw silk", "Ivory", "#efe6d2"], ["Tissue", "Antique gold", "#c9a65c"], ["Velvet", "Garnet", "#7b1e2b"], ["Organza", "Blush", "#e9c8c0"]],
    steps: [["Consultation", "Two hours, with tea. Bring references, heirlooms, your dates."], ["Sketch & toile", "A muslin toile fitted to your measurements."], ["Embroidery", "Zardozi, beading and chikankari by hand."], ["Three fittings", "Shape, then drape, then the finished piece."]],
    faq: [
      ["How far ahead should I order?", "Twelve to sixteen weeks before your wedding. Six to eight weeks is possible for simpler designs; ask us."],
      ["Do you design ivory or pastel bridal?", "Yes. 'Ivory, reconsidered' is our collection for brides who skip red."],
    ],
  },
  {
    slug: "evening-gowns",
    name: "Evening & occasion",
    look: "Look 04",
    from: "From ₹1,40,000",
    weeks: "6–8 weeks · 2 fittings",
    cut: "Column gown · cut 2",
    photo: p.s.dresses,
    line: "Column gowns, saree gowns and cocktail pieces in silk, crepe and velvet.",
    lead: "For receptions, galas and the dinner after the wedding. Silk column gowns like Look 04, draped saree gowns and structured cocktail dresses, cut to your measurements and finished in our Lodhi Colony atelier.",
    fabrics: [["Silk crepe", "Onyx", "#1b1a1a"], ["Satin", "Champagne", "#e6d3ad"], ["Velvet", "Midnight", "#1f2a44"], ["Georgette", "Rose", "#d9a3a0"]],
    steps: [["Consultation", "An hour in the salon or at home."], ["Pattern", "Drafted by hand by our master cutter."], ["First fitting", "In toile, to perfect the line."], ["Final fitting", "In silk, with your shoes and jewellery."]],
    faq: [
      ["Can I rent instead?", "We don't rent, but every piece is designed to be re-worn and altered for years."],
      ["Do you make menswear?", "Sherwanis and bandhgalas to coordinate with a couture order, by request."],
    ],
  },
  {
    slug: "festive-anarkalis",
    name: "Festive anarkalis",
    look: "Look 19",
    from: "From ₹1,60,000",
    weeks: "6 weeks · 2 fittings",
    cut: "Anarkali · cut 4",
    photo: p.s.ethnic,
    line: "Velvet and silk anarkalis with chikankari and gota, for Diwali and the mehendi.",
    lead: "Floor-length anarkalis with 24 to 40 kalis, in velvet, silk and chanderi, embroidered in our Lucknow chikankari studio or with gota and zardozi in Delhi. Look 19, in garnet velvet, is the season's favourite.",
    fabrics: [["Velvet", "Garnet", "#7b1e2b"], ["Chanderi", "Mint", "#bcd7c3"], ["Silk", "Marigold", "#e0a33a"], ["Mul", "Ivory", "#f1ead9"]],
    steps: [["Choose a silhouette", "From our 31 winter looks, or your own."], ["Measurements", "In the salon, or at home in Delhi NCR."], ["Embroidery", "In Lucknow and Delhi, by hand."], ["Fitting", "Two fittings, then pressed and boxed."]],
    faq: [
      ["Can I change the colour of a look?", "Yes. Most looks can be made in any of the season's fabrics."],
      ["Is chikankari done by hand?", "Yes, by our partner studio of karigars in Lucknow."],
    ],
  },
  {
    slug: "trousseau",
    name: "Trousseau edit",
    look: "Look 23",
    from: "From ₹3,00,000 for 5 pieces",
    weeks: "10–14 weeks",
    cut: "5 pieces · cut 12",
    photo: p.tall,
    line: "Five to twelve pieces planned together: for the events, the honeymoon and after.",
    lead: "A trousseau planned as a wardrobe, not a pile. We map every event and the months after, then design five to twelve pieces in a single palette that mix, re-wear and travel well.",
    fabrics: [["Silk", "Sapphire", "#244a8a"], ["Linen", "Sand", "#d9c8a8"], ["Crepe", "Ivory", "#efe8da"], ["Velvet", "Bottle green", "#1f4a3a"]],
    steps: [["Wardrobe map", "Every event and outfit on one page."], ["Palette", "One colour story that mixes and re-wears."], ["Design", "Five to twelve pieces, sketched together."], ["Fittings", "Grouped, so you come in fewer times."]],
    faq: [
      ["Can family members order too?", "Yes. We often design coordinating pieces for the bride's mother and sisters."],
      ["How many fittings are there?", "Usually three, with all pieces fitted together each time."],
    ],
  },
  {
    slug: "bespoke-design",
    name: "Bespoke from your reference",
    look: "Your look",
    from: "Quoted after consultation",
    weeks: "8–16 weeks",
    cut: "Your pattern · cut 1",
    photo: p.team[0],
    line: "Bring images, swatches or a family heirloom. We'll sketch a piece entirely yours.",
    lead: "Bring a photograph, a fabric swatch or your mother's wedding saree. Our designer sketches with you, our master cutter drafts a pattern by hand, and the piece is quoted before anything is cut.",
    fabrics: [["Heirloom", "Your fabric", "#b56b45"], ["Silk", "Any colour", "#a28bb5"], ["Lace", "Ivory", "#efe9de"], ["Tulle", "Smoke", "#9a9a9e"]],
    steps: [["Bring a reference", "Images, swatches, heirlooms."], ["Sketch", "Drawn with you, in the salon."], ["Quote", "Fixed before anything is cut."], ["Make & fit", "Toile, fittings and finishing."]],
    faq: [
      ["Can you rework an old saree into a lehenga?", "Often, yes, depending on the fabric's condition. Bring it in and we'll look at it together."],
      ["Do you ship abroad?", "We ship insured to the UK, US, UAE and Singapore, with a virtual final fitting by video."],
    ],
  },
];

export const founder = { n: "Noor Siddiqui", r: "Founder & creative director", photo: p.team[1] };

export const faq: Record<string, [string, string][]> = {
  "Ordering": [
    ["How far ahead should I order?", "Bridal couture takes 12 to 16 weeks with three fittings. For festive wear, six weeks is usually enough."],
    ["Can you design from my reference?", "Yes. Bring images, fabric swatches or a family heirloom, and our designer sketches a piece that is entirely yours."],
    ["What does a consultation cost?", "Your first consultation is complimentary, with no obligation to order."],
  ],
  "Payment & changes": [
    ["How do I pay?", "A 50% advance before we cut fabric, and the balance before your final fitting, by bank transfer, UPI or card."],
    ["Can I make changes after ordering?", "Design changes are free until fabric is cut. After that, we'll quote for any change."],
    ["Can I return a couture piece?", "Made-to-order pieces can't be returned, but we'll put right any fault and include one free alteration within 30 days."],
  ],
  "Fittings & delivery": [
    ["Do you do home fittings?", "Yes, anywhere in Delhi NCR, by appointment."],
    ["Do you ship abroad?", "We ship insured to the UK, US, UAE and Singapore, with a virtual final fitting by video."],
  ],
};
