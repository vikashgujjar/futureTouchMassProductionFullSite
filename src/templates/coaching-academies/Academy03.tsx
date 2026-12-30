import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Swara Music School — a music school in Pune. Realistic one-page site: courses, monthly fees, recitals, the faculty, family feedback, FAQ and a free trial form. Playfair Display and DM Sans, navy. */

const p = getPhotos("academy-03");
const L = realLanding({
  name: "Swara",
  sub: "Music school · Kothrud, Pune · Since 2003",
  links: [{ label: "Courses", href: "#courses" }, { label: "Fees & recitals", href: "#fees" }, { label: "Why Swara", href: "#why" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a free trial",
  head: "font-playfair font-semibold",
  body: "font-dm-sans",
  colors: { ac: "#1e3a8a", acDark: "#172e6e", ink: "#141a2b", bg: "#fbfaf7", soft: "#eef0f6", dark: "#141a2b", onAc: "#ffffff" },
  radius: "12px",
  button: "999px",
  phone: "+91 20 2546 3380",
  whatsapp: true,
  address: "Karve Road, Kothrud, Pune 411038",
  hours: [["Weekdays", "3 – 9 pm"], ["Weekends", "9 am – 7 pm"], ["Practice rooms", "Free to book on weekdays"]],
  email: "hello@swaramusic.in",
  legal: "Swara Music School",
});

export default function Academy03() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Swara Music School · Kothrud, Pune · Since 2003"} title={"Piano, guitar, violin and vocal lessons in Kothrud."} text={"Small classes and patient teachers for children and adults, with two recitals a year. Your first lesson is free."} photos={[p.s.music]} actions={<><L.Btn href="#contact">{"Book a free trial"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the school"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="courses" tone="white">
        <L.H2>{"Courses"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Piano", text: "Graded exams 1–8, plus pop and film-music tracks.", meta: "₹4,200 / month", photo: p.gallery[1] }, { title: "Guitar", text: "Acoustic and electric, chords to lead, with a monthly jam night.", meta: "₹3,600 / month", photo: p.gallery[0] }, { title: "Violin", text: "Western classical, with a Carnatic-violin option.", meta: "₹4,000 / month", photo: p.gallery[2] }, { title: "Hindustani vocal", text: "Riyaz, raga study and graded exams, with Pt. Anand Kulkarni.", meta: "₹3,200 / month", photo: p.s.music }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><L.H2 sub={"One-time registration ₹1,000. Siblings get 10% off."}>{"Monthly fees"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Hindustani vocal", "8 classes a month, groups of 6 · ages 7+", "₹3,200 / month"], ["Guitar", "8 classes a month, groups of 4 · ages 8+", "₹3,600 / month"], ["Violin", "4 private lessons a month · ages 6+", "₹4,000 / month"], ["Piano", "4 private lessons a month · ages 6+", "₹4,200 / month"]]} /></div><div className="mt-14"><L.H2>{"Recitals & events"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Date"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Event"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Details"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Sat 18 Apr"}</th><td className="px-4 py-3 opacity-80">{"Spring Recital"}</td><td className="px-4 py-3 opacity-80">{"Every student performs one piece, in a city auditorium. Free entry for families."}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Sun 26 Jul"}</th><td className="px-4 py-3 opacity-80">{"Monsoon Raga Baithak"}</td><td className="px-4 py-3 opacity-80">{"An evening of Malhar ragas by our vocal and violin students, at the studio."}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Sat 12 Sep"}</th><td className="px-4 py-3 opacity-80">{"Exam-prep masterclass"}</td><td className="px-4 py-3 opacity-80">{"Grade 5–8 candidates play for a visiting examiner and get written feedback."}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Sat 12 Dec"}</th><td className="px-4 py-3 opacity-80">{"Winter Showcase"}</td><td className="px-4 py-3 opacity-80">{"Ensembles, bands and soloists: our biggest night of the year."}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="why" tone="white"><L.Split photo={p.tall}><L.H2>{"Why families choose Swara"}</L.H2><div className="mt-6"><L.Ticks items={["45-minute weekly lessons, one-to-one or in small groups", "Preparation for international and national graded exams", "Practice rooms with instruments, free to book on weekdays", "Two recitals a year, on a real stage", "No instrument needed for the first month"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our families"}</L.H2><div className="mt-10"><L.Reviews items={[["My daughter played her first piece on stage after six months. She hasn't stopped practising since.", "Parent of a piano student, age 8"], ["I started guitar at 42. Ronit is endlessly patient.", "Adult guitar student"], ["The raga baithak evenings are the highlight of our year.", "Parent of a vocal student"]]} /></div><div className="mt-14"><L.H2>{"The faculty"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Ronit Fernandes", role: "Guitar", photo: p.team[0] }, { name: "Pt. Anand Kulkarni", role: "Hindustani vocal · Kirana gharana", photo: p.team[1] }, { name: "Daniel Sequeira", role: "Piano", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What age can my child start?", "Piano and violin from 6, vocal from 7 and guitar from 8. Adults of any age are welcome."], ["Do I need my own instrument?", "Not for the first month. Practice rooms with instruments are free to book on weekdays."], ["Do you prepare students for graded exams?", "Yes. Our teachers prepare students for international and national graded music exams at every level."], ["Are there any extra fees?", "A one-time registration fee of ₹1,000. Siblings get 10% off."]]} /></div></L.Section>
      <L.Contact title={"Your first lesson is on us"} sub={"A 30-minute trial with a teacher, to see which instrument, and which teacher, fits."} fields={[...nameFields, {"name": "instrument", "label": "Instrument", "type": "select", "half": true, "options": ["Piano", "Guitar", "Violin", "Hindustani vocal"]}, {"name": "age", "label": "Student's age", "type": "text", "half": true}]} submit={"Book my free trial"} success={"See you at the studio. We'll call to fix a trial slot that suits you."} />
    </L.Root>
  );
}
