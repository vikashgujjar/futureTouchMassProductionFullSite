import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Saanjh Ethnic: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("boutique-02");
export const to = sitePaths("boutique-02");

export const info: SiteInfo = {
  business: "Saanjh",
  legalName: "Saanjh Ethnic",
  industry: "boutiques",
  address: "Shop No. 214, Johari Bazaar, Jaipur 302003",
  city: "Jaipur",
  phone: "0141 257 7171",
  email: "padhariye@saanjh.in",
  hours: [["Wed – Mon", "11 am – 9 pm"], ["Tuesday", "Closed"], ["Private viewings", "By appointment, any open day"]],
  updated: "1 December 2026",
  deposit: "Custom lehengas, blouses and restoration work need a 50% advance; the balance is due on collection.",
};

export const links = [
  { label: "Collections", href: to.services, key: "services" },
  { label: "Our heritage", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Visit the haveli", href: to.contact, key: "contact" },
];

export type Piece = { t: string; pr: string; craft: string };
export type Service = {
  slug: string;
  name: string;
  hindi: string;
  dye: string;
  photo: PhotoData;
  line: string;
  lead: string;
  pieces: Piece[];
  crafts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "sarees",
    name: "Sarees",
    hindi: "साड़ी",
    dye: "#b8382b",
    photo: p.gallery[0],
    line: "Banarasi, Kanjeevaram, bandhej and chanderi, straight from the weavers.",
    lead: "Our saree room holds around four hundred sarees at a time, bought directly from weaver families in Varanasi, Kanchipuram, Chanderi and here in Rajasthan. We'll drape any of them on you, and stitch a blouse to match in our tailoring room.",
    pieces: [{ t: "Banarasi Kadhua", pr: "₹42,000", craft: "Varanasi · silk, zari" }, { t: "Kanjeevaram Silk", pr: "₹68,000", craft: "Kanchipuram · korvai border" }, { t: "Chanderi Tissue", pr: "₹18,900", craft: "Chanderi · silk-cotton" }, { t: "Bandhej Georgette", pr: "₹14,500", craft: "Jaipur · tie-dye" }],
    crafts: [["Kadhua", "Each motif woven separately by hand, so the back is clean."], ["Korvai", "Border and body woven apart and interlocked."], ["Bandhej", "Thousands of tiny knots tied before dyeing."]],
    faq: [
      ["Do you stitch blouses?", "Yes, in about 7 days, from ₹2,200 for a simple blouse. Rush stitching in 3 days is available."],
      ["Do the sarees come with fall and pico?", "We add fall and pico free of charge, usually on the same day."],
    ],
  },
  {
    slug: "lehengas",
    name: "Lehengas",
    hindi: "लहंगा",
    dye: "#1f2f5c",
    photo: p.hero,
    line: "Gota-patti, mirror-work and velvet zardozi, ready or made to measure.",
    lead: "Lehengas for brides, sisters and every function in between. Choose from the rail or have one made to your measurements in four to eight weeks, with gota-patti and mirror-work done by hand in our Jaipur workshops.",
    pieces: [{ t: "Gota-patti Lehenga", pr: "₹1,24,000", craft: "Jaipur · gota-patti" }, { t: "Velvet Zardozi", pr: "₹1,65,000", craft: "Velvet · zardozi" }, { t: "Mirror-work Ghagra", pr: "₹58,000", craft: "Kutch · mirror-work" }],
    crafts: [["Gota-patti", "Ribbons of gold and silver laid and stitched into motifs."], ["Zardozi", "Metal thread and beads worked by hand on a frame."], ["Mirror-work", "Tiny mirrors held in place with stitched rings."]],
    faq: [
      ["How long does a made-to-measure lehenga take?", "Four to eight weeks, with two fittings. Tell us your wedding date early."],
      ["Can I change the colour?", "Most lehengas can be made in other colours; gota and zari stay the same."],
    ],
  },
  {
    slug: "jewellery",
    name: "Jewellery",
    hindi: "गहने",
    dye: "#e2a72e",
    photo: p.s.jewelry,
    line: "Kundan, polki-style and gold-plated pieces to finish the look.",
    lead: "A small jewellery counter of kundan haathphools, chandbalis, maang tikkas and chokers, chosen to go with our sarees and lehengas. All pieces are gold-plated silver or brass, clearly labelled, and priced for wearing, not locking away.",
    pieces: [{ t: "Kundan Haathphool", pr: "₹22,500", craft: "Gold-plated silver · kundan" }, { t: "Gold-plated Chandbali", pr: "₹9,800", craft: "Gold-plated brass" }, { t: "Maang Tikka", pr: "₹6,400", craft: "Kundan · pearls" }],
    crafts: [["Kundan", "Glass stones set in gold foil, the Jaipur way."], ["Meenakari", "Enamel colours fired onto the back of pieces."], ["Plating", "Every piece is labelled with its base metal."]],
    faq: [
      ["Is the jewellery real gold?", "No. Our pieces are gold-plated silver or brass, and each label says which."],
      ["Can I return jewellery?", "Unworn jewellery can be exchanged within 7 days with its tag; earrings can't be returned for hygiene reasons."],
    ],
  },
  {
    slug: "family-wedding-styling",
    name: "Family wedding styling",
    hindi: "शादी",
    dye: "#6d2f5c",
    photo: p.s.bridal,
    line: "The whole family dressed in one colour story, from the bride to the grandparents.",
    lead: "Book a private viewing in the haveli's upstairs room and we'll plan every outfit for every function: the bride's family, the groom's, and the sangeet dance troupe. Colours that work together in photographs, and sizes for everyone.",
    pieces: [{ t: "Private viewing", pr: "Complimentary", craft: "Upstairs room · chai included" }, { t: "Colour story", pr: "Included", craft: "One palette per function" }, { t: "Sherwanis & kurtas", pr: "From ₹18,000", craft: "Made to measure" }],
    crafts: [["Palette", "One colour story for each function."], ["Sizes", "Measurements for the whole family in one visit."], ["Fittings", "Grouped, so everyone comes together."]],
    faq: [
      ["How many people can you dress?", "We've dressed families of more than twenty. Book a longer viewing and bring everyone."],
      ["Do you do menswear?", "Yes: sherwanis, bandhgalas and kurta sets, made to measure."],
    ],
  },
  {
    slug: "heirloom-restoration",
    name: "Heirloom restoration",
    hindi: "विरासत",
    dye: "#2f6b4f",
    photo: p.team[0],
    line: "Old sarees repaired, re-zaried and given a new blouse, ready to wear again.",
    lead: "Bring your mother's or grandmother's wedding saree. Our karigars repair tears, replace worn zari borders and clean old stains where possible, then we stitch a new blouse so it can be worn at your own wedding.",
    pieces: [{ t: "Assessment", pr: "Free", craft: "In the haveli, with you" }, { t: "Border & zari repair", pr: "From ₹4,500", craft: "By hand" }, { t: "New matching blouse", pr: "From ₹2,200", craft: "Our tailoring room" }],
    crafts: [["Darning", "Tears rewoven thread by thread."], ["Re-zari", "Worn borders replaced with new zari."], ["Care", "Cleaned gently, wrapped in muslin."]],
    faq: [
      ["How long does restoration take?", "Usually three to six weeks, depending on the work. We'll tell you after the free assessment."],
      ["Can every saree be restored?", "Not always. Very fragile silk may only be partly repaired; we'll be honest about what's possible."],
    ],
  },
];

export const care: [string, string][] = [
  ["Dry clean only", "For zari, zardozi and anything embroidered with metal thread."],
  ["Fold in muslin", "Wrap silk in soft cotton, never plastic, so it can breathe."],
  ["Refold every season", "Change the fold lines so the silk never cracks along a crease."],
  ["Keep away from perfume", "Spray before you dress. Alcohol tarnishes zari over time."],
];

export const patrons: [string, string][] = [
  ["My mother's wedding saree was restored here and then matched with a new blouse. I wore it at my own sangeet.", "Priya, Lucknow"],
  ["They styled our whole family for my brother's wedding, eleven of us, and every colour worked together.", "Aditya, Kanpur"],
  ["The chikankari is the finest I've found outside of my nani's trunk.", "Farah, Delhi"],
];

export const owner = { n: "Rekha Mathur", r: "Third generation, Saanjh", photo: p.team[1] };

export const faq: Record<string, [string, string][]> = {
  "Shopping": [
    ["Do I need an appointment?", "No, walk in any day except Tuesday. For weddings and trousseau, book a private viewing so we can keep the upstairs room for you."],
    ["Do you ship?", "Yes, across India by insured courier, and abroad on request."],
    ["Are prices fixed?", "Yes, prices are marked and include GST. No bargaining needed, though the chai is free."],
  ],
  "Tailoring": [
    ["How long does blouse stitching take?", "About 7 days, or 3 days with rush stitching."],
    ["Do you make lehengas to measure?", "Yes, in four to eight weeks with two fittings."],
  ],
  "Returns": [
    ["Can I exchange a saree?", "Unworn sarees can be exchanged or returned within 7 days with the tag attached, before fall and pico are added."],
    ["What about custom pieces?", "Made-to-measure, altered and restored pieces can't be returned, but we'll put right any fault in our work."],
  ],
};
