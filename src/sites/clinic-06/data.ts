import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Clarity Eye Centre: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("clinic-06");
export const to = sitePaths("clinic-06");

export const info: SiteInfo = {
  business: "Clarity Eye Centre",
  legalName: "Clarity Eye Centre",
  industry: "clinics",
  address: "C.G. Road, Navrangpura, Ahmedabad 380009",
  city: "Ahmedabad",
  phone: "+91 79 2640 1234",
  email: "care@clarityeye.in",
  hours: [["Mon – Sat", "9 am – 7 pm"], ["Sunday", "Closed"], ["Optical studio", "Mon – Sat, 10 am – 8 pm"]],
  updated: "1 December 2026",
  deposit: "Surgery is confirmed after a free evaluation and a written estimate. EMI is available on LASIK and cataract surgery.",
};

export const links = [
  { label: "Treatments & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "lasik",
    name: "LASIK & SMILE",
    tag: "From ₹55,000",
    photo: p.gallery[2],
    line: "Bladeless laser vision correction, after a free 90-minute evaluation.",
    lead: "Bladeless LASIK and SMILE correct short-sight, long-sight and astigmatism, usually within about −1 to −10. The procedure takes around 15 minutes per eye. A free 90-minute evaluation measures your cornea and tells you honestly whether you're suitable; higher powers may suit implantable lenses instead.",
    facts: [["LASIK", "From ₹55,000, both eyes"], ["SMILE", "From ₹95,000, both eyes"], ["Evaluation", "Free, about 90 minutes"], ["EMI", "Available"]],
    faq: [["Does LASIK hurt?", "Numbing drops are used; most people feel pressure, not pain."], ["When can I go back to work?", "Usually in a day or two for desk work."]],
  },
  {
    slug: "cataract-surgery",
    name: "Cataract surgery",
    tag: "Home the same day",
    photo: p.s.consult,
    line: "Day-care cataract surgery with a choice of lenses, home the same day.",
    lead: "Cataract surgery replaces the clouded natural lens with a clear artificial one. It's done as a day procedure under numbing drops, and most patients go home within a few hours. At your consultation we explain the lens options, including multifocal lenses, and give you a written estimate.",
    facts: [["Stay", "Day care, home the same day"], ["Anaesthesia", "Numbing drops"], ["Lenses", "Monofocal, toric or multifocal"], ["Estimate", "Written, after consultation"]],
    faq: [["When should cataract be operated?", "When it starts to affect daily life, such as reading or driving."], ["Will I need glasses after?", "It depends on the lens you choose; we'll explain at consultation."]],
  },
  {
    slug: "retina-glaucoma",
    name: "Retina & glaucoma",
    tag: "OCT on site",
    photo: p.gallery[5],
    line: "OCT scans, injections and laser for diabetic eyes, retina problems and glaucoma.",
    lead: "Diabetes, high blood pressure and age can affect the retina, and glaucoma can damage sight without any symptoms. We scan the retina and optic nerve with OCT, check eye pressure and treat with drops, laser or injections where needed.",
    facts: [["Scans", "OCT and wide-field retina imaging"], ["Treatments", "Drops, laser, injections"], ["Doctor", "Dr. Riddhi Shah"], ["Diabetic eye check", "Yearly"]],
    faq: [["I have diabetes. How often should my eyes be checked?", "At least once a year, even if your vision seems fine."], ["Is glaucoma curable?", "Damage can't be reversed, but treatment can stop it getting worse."]],
  },
  {
    slug: "childrens-eye-care",
    name: "Children's eye care",
    tag: "₹800",
    photo: p.s.pediatrics,
    line: "Squint, lazy eye and myopia control for growing eyes.",
    lead: "Children rarely complain about their vision, so checks matter. We look for squint, lazy eye and short-sight, and offer myopia-control lenses and drops to slow its progression in growing eyes.",
    facts: [["Check", "₹800"], ["Conditions", "Squint, lazy eye, myopia"], ["Myopia control", "Lenses and drops"], ["First check", "Before starting school"]],
    faq: [["When should my child's eyes be checked?", "Before they start school, and yearly if they wear glasses."], ["Does screen time cause myopia?", "Long hours of close work and little time outdoors are linked to it; we'll advise."]],
  },
  {
    slug: "optical-studio",
    name: "Optical studio",
    tag: "Ready in 2 hours",
    photo: p.gallery[4],
    line: "Frames, lenses cut in-house, contact lenses and prescription sunglasses.",
    lead: "Our optical studio cuts single-vision lenses in-house, usually within two hours; progressives take two to three days. Choose from a wide range of frames, try contact lenses with an optometrist, or get sunglasses with your power.",
    facts: [["Single vision", "Usually ready in 2 hours"], ["Progressives", "2–3 days"], ["Warranty", "1-year breakage warranty"], ["Adjustments", "Free, for life"]],
    faq: [["Can I bring an outside prescription?", "Yes, if it's recent; we'll check it first."], ["Do you have blue-light lenses?", "Yes, along with progressive and myopia-control lenses."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Eye tests": [["How often should I get my eyes checked?", "Every two years for most adults, and every year after 40 or if you have diabetes."], ["Will my pupils be dilated?", "Sometimes, for a full retina check. Vision is blurry for 3–4 hours, so bring sunglasses and don't drive."]],
  "LASIK": [["What does LASIK cost?", "Bladeless LASIK from ₹55,000 for both eyes; SMILE from ₹95,000. EMI is available."], ["Is the evaluation really free?", "Yes, and there's no obligation."]],
  "Glasses": [["Can I get my glasses the same day?", "Single-vision lenses are usually ready in two hours. Progressives take two to three days."]],
};
