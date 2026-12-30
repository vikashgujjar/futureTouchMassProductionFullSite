import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Sanjeevani Multispeciality Hospital — a multispeciality hospital in Kothrud, Pune. Realistic one-page site: departments, patient and visitor information, facilities, doctors, billing FAQ and an OPD booking form. IBM Plex Sans, green. */

const p = getPhotos("clinic-09");
const L = realLanding({
  name: "Sanjeevani Hospital",
  sub: "350 beds · Kothrud, Pune",
  links: [{ label: "Departments", href: "#departments" }, { label: "Patients & visitors", href: "#visitors" }, { label: "Facilities", href: "#facilities" }, { label: "FAQ", href: "#faq" }],
  cta: "Book an OPD appointment",
  head: "font-plex-sans font-semibold",
  body: "font-plex-sans",
  colors: { ac: "#0f7a55", acDark: "#0b5f42", ink: "#0f1f1a", bg: "#ffffff", soft: "#ecf6f1", dark: "#0f1f1a" },
  radius: "8px",
  button: "6px",
  phone: "+91 20 6789 0000",
  address: "Survey No. 51, Kothrud, Pune 411038",
  hours: [["Emergency", "24 × 7"], ["OPD", "Mon – Sat, 9 am – 5 pm"], ["Visiting hours", "11 am – 1 pm and 5 – 8 pm"]],
  email: "care@sanjeevanihospital.in",
  legal: "Sanjeevani Healthcare Pvt. Ltd.",
});

export default function Clinic09() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"350 beds · 28 specialities · Kothrud, Pune"} title={"A full hospital, close to home."} text={"140 consultants, a 24-hour emergency and trauma centre, a Level III NICU and cashless treatment with most insurers."} photos={[p.about, p.s.cardio, p.s.pediatrics]} actions={<><L.Btn href="#contact">{"Book an OPD appointment"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Emergency 24 × 7"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="departments" tone="white">
        <L.H2>{"Centres of excellence"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Cardiology", text: "A 24-hour cath lab, heart failure clinic, cardiac surgery and cardiac rehab.", meta: "24 × 7 cath lab", photo: p.s.cardio }, { title: "Neurosciences", text: "A stroke-ready unit with 3T MRI, an epilepsy clinic and spine surgery.", meta: "Stroke-ready", photo: p.s.imaging }, { title: "Orthopaedics", text: "Joint replacement, arthroscopy, sports injuries and trauma care.", meta: "Joints, sport & trauma", photo: p.gallery[3] }, { title: "Mother & child", text: "Pregnancy care, high-risk pregnancy, painless delivery and a Level III NICU.", meta: "Level III NICU", photo: p.s.pediatrics }, { title: "Diagnostics", text: "Lab, CT, MRI, PET-CT and nuclear medicine, with reports online.", meta: "Open 24 × 7", photo: p.gallery[5] }, { title: "Emergency & trauma", text: "A 24-hour emergency department, trauma centre and ambulance service.", meta: "24 × 7", photo: p.cta }]} /></div>
      </L.Section>
      <L.Section id="visitors" tone="soft"><L.H2>{"Patients & visitors"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Visiting hours", undefined, "11 am – 1 pm and 5 – 8 pm. One attendant pass per patient; ICU visits 5 – 6 pm only."], ["Insurance & TPA", undefined, "Cashless with most major insurers. TPA desk on the ground floor, 8 am – 10 pm."], ["Ambulance", undefined, "Advanced life-support ambulances across Pune. Call +91 20 6789 0000."], ["OPD", undefined, "Monday to Saturday, 9 am – 5 pm. Token by SMS one hour before your slot."], ["Pharmacy & blood bank", undefined, "Open 24 hours"]]} /></div></L.Section>
      <L.Section id="facilities" tone="white"><L.Split photo={p.about}><L.H2>{"Facilities at a glance"}</L.H2><div className="mt-6"><L.Ticks items={["24-hour emergency and trauma centre", "60 ICU beds, including a cardiac ICU", "Level III NICU for newborns", "8 modular operating theatres", "3T MRI and 128-slice CT", "Dialysis unit, 24-hour pharmacy and blood bank"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From patients and families"}</L.H2><div className="mt-10"><L.Reviews items={[["The emergency team saw my father within minutes and explained everything.", "Family of a patient, Kothrud"], ["The TPA desk sorted our cashless approval the same afternoon.", "Patient, Warje"], ["The NICU nurses were patient with us every single day.", "Parents, Karve Nagar"]]} /></div><div className="mt-14"><L.H2>{"Find a doctor"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Dr. Suresh Patil", role: "Cardiology · MD, DM · 24 yrs", photo: p.team[0] }, { name: "Dr. Nandini Joshi", role: "Obstetrics & Gynaecology · MS, DNB · 18 yrs", photo: p.team[1] }, { name: "Dr. Farhan Qureshi", role: "Orthopaedics · MS Ortho · 15 yrs", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How do I book an OPD appointment?", "Use the form or call us. You'll receive a token by SMS an hour before your slot."], ["What are OPD hours?", "Monday to Saturday, 9 am – 5 pm."], ["Is cashless treatment available?", "Yes, with most major insurers and TPAs, and government schemes where applicable. Bring your policy card and ID."], ["How long does pre-authorisation take?", "Planned admissions are usually approved in 4 to 6 hours. Emergencies are admitted first and authorised alongside."]]} /></div></L.Section>
      <L.Contact title={"Book an OPD appointment"} sub={"You'll receive a token number by SMS one hour before your slot."} fields={[...nameFields, {"name": "dept", "label": "Department", "type": "select", "half": true, "options": ["Cardiology", "Neurosciences", "Orthopaedics", "Mother & child", "Diagnostics", "General medicine", "Other"]}, {"name": "doctor", "label": "Doctor (optional)", "type": "select", "half": true, "options": ["Any available", "Dr. Suresh Patil", "Dr. Nandini Joshi", "Dr. Farhan Qureshi"]}]} submit={"Book appointment"} success={"Appointment requested. You'll receive a token number by SMS before your slot."} />
    </L.Root>
  );
}
