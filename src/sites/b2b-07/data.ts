import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* AgroPure Foods: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("b2b-07");
export const to = sitePaths("b2b-07");

export const info: SiteInfo = {
  business: "AgroPure Foods",
  legalName: "AgroPure Foods Pvt. Ltd.",
  industry: "b2b-industrial",
  address: "Sanwer Road Industrial Area, Indore 452015",
  city: "Indore",
  phone: "+91 731 472 3300",
  email: "trade@agropure.in",
  hours: [["Trade desk", "Mon – Sat, 9 am – 7 pm"], ["Warehouse", "Mon – Sat, 8 am – 8 pm"], ["Rate sheet", "Daily by WhatsApp"]],
  updated: "1 December 2026",
  deposit: "Domestic orders are paid before dispatch unless credit is agreed. Export orders by letter of credit or advance.",
};

export const links = [
  { label: "Products", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "basmati-rice",
    name: "Basmati rice",
    tag: "Lots from 25 t",
    photo: p.gallery[5],
    line: "1121 Sella, Pusa and Traditional basmati.",
    lead: "We supply 1121 Sella, Pusa and Traditional basmati, cleaned, sortexed and graded by grain length and broken percentage, in 25–50 kg bags or your own branded packs.",
    facts: [["Varieties", "1121 Sella, Pusa, Traditional"], ["Full lot", "25 t"], ["Packing", "25–50 kg or private label"], ["Fresh crop", "October – December"]],
    faq: [["Can I get an aged rice lot?", "Yes, ask about aged stock."], ["Do you export basmati?", "Yes, from one 20-ft container."]],
  },
  {
    slug: "wheat-atta",
    name: "Wheat & atta",
    tag: "Lots from 20 t",
    photo: p.gallery[3],
    line: "MP Sharbati and Lokwan wheat, and chakki atta.",
    lead: "Madhya Pradesh Sharbati and Lokwan wheat, cleaned and graded, plus chakki-ground atta for retailers, bakeries and institutions.",
    facts: [["Varieties", "Sharbati, Lokwan"], ["Atta", "Chakki-ground"], ["Full lot", "20 t"], ["Fresh crop", "March – May"]],
    faq: [["Do you pack atta in small sizes?", "Yes, from 1 kg under your brand."], ["Is the wheat cleaned?", "Yes, destoned, sortexed and graded."]],
  },
  {
    slug: "pulses",
    name: "Pulses",
    tag: "Lots from 10 t",
    photo: p.gallery[2],
    line: "Toor, moong, chana and masoor dal.",
    lead: "Whole and split pulses, including toor, moong, chana and masoor, cleaned, polished or unpolished as you prefer, and graded for size and uniformity.",
    facts: [["Pulses", "Toor, moong, chana, masoor"], ["Finish", "Polished or unpolished"], ["Full lot", "10 t"], ["Chana arrivals", "February – April"]],
    faq: [["Do you supply unpolished dal?", "Yes."], ["Can you provide lab reports?", "Yes, with every lot."]],
  },
  {
    slug: "whole-spices",
    name: "Whole spices",
    tag: "Lots from 5 t",
    photo: p.tall,
    line: "Cumin, coriander and turmeric fingers.",
    lead: "Cumin, coriander seed and turmeric fingers, cleaned and sorted for spice grinders and exporters, with residue testing on every lot.",
    facts: [["Spices", "Cumin, coriander, turmeric"], ["Full lot", "5 t"], ["Testing", "Residues and aflatoxin"], ["Turmeric arrivals", "January – March"]],
    faq: [["Do you grind spices?", "No, we supply whole spices."], ["Can I specify a curcumin level?", "Ask our trade desk for current lots."]],
  },
  {
    slug: "maize-oilseeds",
    name: "Maize & oilseeds",
    tag: "Lots from 20 t",
    photo: p.gallery[5],
    line: "Feed and starch maize, mustard, soybean and groundnut.",
    lead: "Feed and starch-grade maize below 14% moisture, and mustard, soybean and groundnut for crushers and feed makers.",
    facts: [["Maize", "Under 14% moisture, lots from 50 t"], ["Oilseeds", "Mustard, soybean, groundnut, lots from 20 t"], ["Transport", "Rail or road"], ["Maize arrivals", "September – November"]],
    faq: [["Do you deliver by rail?", "Yes, for full rakes; ask us."], ["Can you supply jumbo bags?", "Yes."]],
  },
  {
    slug: "private-label",
    name: "Private label",
    tag: "1–50 kg packs",
    photo: p.s.warehouse,
    line: "Your brand on our cleaned, graded grain.",
    lead: "We pack rice, atta, pulses and spices in your branded bags from 1 kg to 50 kg, and handle the FSSAI labelling, so you can sell under your own name.",
    facts: [["Pack sizes", "1 – 50 kg"], ["Labelling", "FSSAI labels handled"], ["Products", "Rice, atta, pulses, spices"], ["Minimum", "Ask our trade desk"]],
    faq: [["Do you print the bags?", "We can source printed bags or use yours."], ["Who is the manufacturer on the label?", "We are listed as the packer, as the law requires."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Orders": [["What's the minimum order?", "One tonne per product for domestic buyers, and one 20-ft container for export."], ["Can I get a sample first?", "Free 1 kg samples of up to three products, couriered within two days."]],
  "Private label": [["Do you offer private labelling?", "Yes. We pack in your branded bags from 1 kg to 50 kg, with FSSAI labelling handled by us."]],
  "Quality": [["How do you test quality?", "Moisture testing, optical sorting and third-party lab tests for residues and aflatoxin on every lot."]],
};
