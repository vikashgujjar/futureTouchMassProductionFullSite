import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Heartline Cardiology — an interventional cardiology practice in Chennai. Realistic one-page site: procedures, consultation and test fees, warning signs, training, patient FAQ and a consultation request. Libre Baskerville + Manrope, navy. */

const p = getPhotos("clinic-04");
const L = realLanding({
  name: "Heartline Cardiology",
  sub: "Interventional cardiology · Chennai",
  links: [{ label: "Services", href: "#services" }, { label: "Fees", href: "#fees" }, { label: "Training", href: "#training" }, { label: "FAQ", href: "#faq" }],
  cta: "Request a consultation",
  head: "font-baskerville",
  body: "font-manrope",
  colors: { ac: "#12264d", acDark: "#0b1a38", ink: "#141a26", bg: "#ffffff", soft: "#eff2f7", dark: "#141a26" },
  radius: "4px",
  button: "4px",
  phone: "+91 44 2829 0000",
  address: "Heartline Centre, Greams Road, Chennai 600006",
  hours: [["OPD", "Mon, Wed, Fri · 10 am – 2 pm"], ["Cardiac line", "24 hours"], ["Diagnostics", "Mon – Sat, 8 am – 6 pm"]],
  email: "care@heartlinecardiology.in",
  legal: "Heartline Cardiology",
  header: "dark",
});

export default function Clinic04() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Interventional cardiology · Greams Road, Chennai"} title={"Careful cardiology, and honest second opinions."} text={"Dr. Raghav Iyer, MD, DM (Cardiology), has twenty-two years in interventional cardiology, and tells patients when they don't need a procedure."} photos={[p.tall, p.s.cardio, p.gallery[0]]} actions={<><L.Btn href="#contact">{"Request a consultation"}</L.Btn><L.Btn href={L.tel} kind="outline">{"24-hour cardiac line"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"Procedures & services"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Consultation", text: "An unhurried consultation with Dr. Iyer, with tests on site if needed.", meta: "₹1,500", photo: p.s.consult }, { title: "Second opinions", text: "Your angiogram and reports reviewed personally before a recommended procedure.", meta: "₹2,500", photo: p.gallery[5] }, { title: "Coronary angioplasty", text: "Radial-access stenting, with most patients home within 24 hours.", meta: "Quoted after consultation", photo: p.gallery[0] }, { title: "Cardiac diagnostics", text: "ECG, 2D echo, treadmill test, Holter and CT coronary angiography on site.", meta: "From ₹400", photo: p.s.cardio }, { title: "Valve interventions", text: "Catheter valve procedures for patients unsuitable for open surgery.", meta: "Quoted after consultation", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"Consultation & tests"}</L.H2><div className="mt-6"><L.PriceList items={[["Consultation", "With Dr. Iyer", "₹1,500"], ["Second-opinion review", "Reports reviewed before you meet", "₹2,500"], ["ECG", "On site", "₹400"], ["2D echo", "On site", "₹2,800"], ["Treadmill test (TMT)", "On site", "₹2,200"], ["24-hour Holter", "Fitted and removed here", "₹3,500"]]} note={"Procedures such as angioplasty are quoted in a written estimate after consultation."} /></div></div><div><L.H2>{"Don't wait on these warning signs"}</L.H2><div className="mt-6"><L.PriceList items={[["Chest pressure or pain spreading to the arm, jaw or back", undefined, "Call 108 now"], ["New breathlessness climbing stairs", undefined, "Book a consultation this week"], ["Palpitations with dizziness or fainting", undefined, "Call our cardiac line"], ["Swelling in both ankles with tiredness", undefined, "Book a consultation"]]} note={""} /></div></div></div></L.Section>
      <L.Section id="training" tone="white"><L.Split photo={p.tall}><L.H2>{"Training & focus"}</L.H2><div className="mt-6"><L.Ticks items={["MBBS, MD (General Medicine), DM (Cardiology)", "Fellowship in interventional cardiology", "Complex angioplasty and valve interventions", "Preventive cardiology for young adults", "Senior consultant and cath lab director"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From patients"}</L.H2><div className="mt-10"><L.Reviews items={[["Dr. Iyer reviewed my angiogram and advised medicines instead of a stent. Two years on, I'm well.", "Patient, 58, Chennai"], ["He explained every option clearly to my family before the procedure.", "Daughter of a patient, Adyar"], ["Home the day after my angioplasty, with a clear plan for recovery.", "Patient, 64, Coimbatore"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What should I bring?", "Previous ECGs, echo and angiography reports, a list of current medicines and any discharge summaries."], ["Do I need a referral?", "No. You can book directly."], ["Can I get a second opinion on a surgery recommendation?", "Yes. Share your reports in advance and the consultation will focus on reviewing the recommended treatment."], ["What if I have chest pain?", "Call 108 immediately or go to the nearest emergency department. Don't wait for an appointment."]]} /></div></L.Section>
      <L.Contact title={"Request a consultation or second opinion"} sub={"Send your reports with your request. Our care coordinator calls within one working day."} fields={[...nameFields, {"name": "type", "label": "Request", "type": "select", "half": true, "options": ["Consultation", "Second opinion", "Coronary angioplasty", "Cardiac diagnostics", "Valve interventions", "Follow-up"]}, {"name": "date", "label": "Preferred OPD day", "type": "select", "half": true, "options": ["Monday", "Wednesday", "Friday", "Any"]}]} submit={"Submit request"} success={"Request received. Our care coordinator will call within one working day."} />
    </L.Root>
  );
}
