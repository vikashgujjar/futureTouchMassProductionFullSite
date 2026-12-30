import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Sanjeevani Multispeciality Hospital: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("clinic-09");
export const to = sitePaths("clinic-09");

export const info: SiteInfo = {
  business: "Sanjeevani Multispeciality Hospital",
  legalName: "Sanjeevani Healthcare Pvt. Ltd.",
  industry: "clinics",
  address: "Survey No. 51, Kothrud, Pune 411038",
  city: "Pune",
  phone: "+91 20 6789 0000",
  email: "care@sanjeevanihospital.in",
  hours: [["Emergency", "24 × 7"], ["OPD", "Mon – Sat, 9 am – 5 pm"], ["Visiting hours", "11 am – 1 pm and 5 – 8 pm"]],
  updated: "1 December 2026",
  deposit: "Planned admissions are given a written estimate by room category. An admission deposit, shown in the estimate, is adjusted against the final bill; emergencies are admitted first.",
};

export const links = [
  { label: "Departments", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "cardiology",
    name: "Cardiology",
    tag: "24 × 7 cath lab",
    photo: p.s.cardio,
    line: "A 24-hour cath lab, heart failure clinic, cardiac surgery and cardiac rehab.",
    lead: "Our heart centre has two cath labs open around the clock for heart attacks, a 24-bed cardiac ICU, cardiothoracic surgery, a heart failure clinic and cardiac rehabilitation after treatment.",
    facts: [["Cath labs", "2, open 24 × 7"], ["Cardiac ICU", "24 beds"], ["Head", "Dr. Suresh Patil, MD, DM"], ["Also", "Cardiac surgery, heart failure clinic, rehab"]],
    faq: [["What should I do if I have chest pain?", "Call our emergency number or 108 immediately."], ["Can I get a second opinion?", "Yes, book an OPD appointment and bring your reports."]],
  },
  {
    slug: "neurosciences",
    name: "Neurosciences",
    tag: "Stroke-ready",
    photo: p.s.imaging,
    line: "A stroke-ready unit with 3T MRI, an epilepsy clinic and spine surgery.",
    lead: "Our neurosciences team treats stroke, epilepsy, headaches, nerve disorders and spine problems. The stroke unit works with the emergency department and 3T MRI so treatment can start as quickly as possible.",
    facts: [["Imaging", "3T MRI, 128-slice CT"], ["Stroke", "Stroke-ready unit"], ["Clinics", "Epilepsy, headache, spine"], ["Surgery", "Neuro and spine surgery"]],
    faq: [["What are the signs of stroke?", "Face drooping, arm weakness and speech difficulty. Call for help immediately."], ["Do you treat back pain?", "Yes, through the spine clinic; most cases don't need surgery."]],
  },
  {
    slug: "orthopaedics",
    name: "Orthopaedics",
    tag: "Joints, sport & trauma",
    photo: p.gallery[3],
    line: "Joint replacement, arthroscopy, sports injuries and trauma care.",
    lead: "Our orthopaedic team handles everything from fractures in the emergency department to planned knee and hip replacements, keyhole surgery for sports injuries and physiotherapy afterwards.",
    facts: [["Head", "Dr. Farhan Qureshi, MS Ortho"], ["Surgery", "Joint replacement, arthroscopy"], ["Clinics", "Sports injury clinic"], ["Trauma", "24-hour trauma centre"]],
    faq: [["How long is the stay after knee replacement?", "Usually three to five days."], ["Do you provide physiotherapy?", "Yes, in hospital and as outpatients."]],
  },
  {
    slug: "mother-child",
    name: "Mother & child",
    tag: "Level III NICU",
    photo: p.s.pediatrics,
    line: "Pregnancy care, high-risk pregnancy, painless delivery and a Level III NICU.",
    lead: "From the first antenatal visit to the newborn's first check-ups, our obstetricians, paediatricians and neonatologists work as one team. High-risk pregnancies are supported by a Level III NICU on site.",
    facts: [["Head", "Dr. Nandini Joshi, MS, DNB"], ["NICU", "Level III"], ["Delivery", "Painless delivery available"], ["Also", "Paediatric surgery"]],
    faq: [["Can my partner be with me during labour?", "Yes, one companion in the labour room."], ["Do you offer antenatal classes?", "Yes, ask at the OPD."]],
  },
  {
    slug: "diagnostics",
    name: "Diagnostics",
    tag: "Open 24 × 7",
    photo: p.gallery[5],
    line: "Lab, CT, MRI, PET-CT and nuclear medicine, with reports online.",
    lead: "Our diagnostics department runs a full laboratory, X-ray, ultrasound, CT, 3T MRI, PET-CT and nuclear medicine. The lab and emergency imaging are open 24 hours, and reports are available online.",
    facts: [["Hours", "24 × 7"], ["Imaging", "CT, 3T MRI, PET-CT"], ["Reports", "Online"], ["Home collection", "Available for blood tests"]],
    faq: [["Do I need an appointment for a scan?", "For MRI and PET-CT, yes; blood tests are walk-in."], ["Can I get reports online?", "Yes, with the link sent by SMS."]],
  },
  {
    slug: "emergency",
    name: "Emergency & trauma",
    tag: "24 × 7",
    photo: p.cta,
    line: "A 24-hour emergency department, trauma centre and ambulance service.",
    lead: "Our emergency department is open around the clock with emergency physicians, a trauma team and direct access to the cath lab, CT and operating theatres. Advanced life-support ambulances cover Pune. Emergencies are treated first; insurance and paperwork follow.",
    facts: [["Hours", "24 × 7"], ["Call", "+91 20 6789 0000"], ["Ambulance", "Advanced life support"], ["Payment", "Treatment first, paperwork after"]],
    faq: [["Do I need to pay before emergency treatment?", "No. Emergencies are treated first."], ["Can I call an ambulance directly?", "Yes, on our emergency number, or call 108."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Appointments": [["How do I book an OPD appointment?", "Use the form or call us. You'll receive a token by SMS an hour before your slot."], ["What are OPD hours?", "Monday to Saturday, 9 am – 5 pm."]],
  "Insurance & billing": [["Is cashless treatment available?", "Yes, with most major insurers and TPAs, and government schemes where applicable. Bring your policy card and ID."], ["How long does pre-authorisation take?", "Planned admissions are usually approved in 4 to 6 hours. Emergencies are admitted first and authorised alongside."], ["Can I get an estimate before surgery?", "Yes, a written estimate by room category before any planned procedure."]],
  "Visitors": [["What are visiting hours?", "11 am – 1 pm and 5 – 8 pm. ICU visits 5 – 6 pm only."]],
};
