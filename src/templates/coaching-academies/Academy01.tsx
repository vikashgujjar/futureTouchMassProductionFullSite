import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Apex IIT-JEE Academy — a JEE coaching institute in Kota. Realistic one-page site: courses, fees and batch timings, what students get, student and parent feedback, FAQ and a scholarship test form. Archivo and DM Sans, rust. */

const p = getPhotos("academy-01");
const L = realLanding({
  name: "Apex IIT-JEE",
  sub: "JEE Main & Advanced coaching · Kota · Jaipur",
  links: [{ label: "Courses", href: "#courses" }, { label: "Fees & batches", href: "#fees" }, { label: "Why Apex", href: "#why" }, { label: "FAQ", href: "#faq" }],
  cta: "Register for the scholarship test",
  head: "font-archivo font-bold",
  body: "font-dm-sans",
  colors: { ac: "#9a3412", acDark: "#7c2a0e", ink: "#1c1410", bg: "#ffffff", soft: "#fbf3ec", dark: "#1c1410", onAc: "#ffffff" },
  radius: "6px",
  button: "6px",
  phone: "+91 744 240 7700",
  whatsapp: true,
  address: "Indra Vihar, Kota 324005",
  hours: [["Office", "Mon – Sat, 8 am – 8 pm"], ["Doubt desk", "Daily till 10 pm"], ["Sunday", "Weekly tests, 9 am – 12 pm"]],
  email: "admissions@apexjee.in",
  legal: "Apex IIT-JEE Academy",
  header: "dark",
});

export default function Academy01() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Apex IIT-JEE Academy · Kota and Jaipur"} title={"JEE Main & Advanced coaching in batches of 40."} text={"Weekly full-length tests, printed modules and a doubt desk open till 10 pm. Scholarship test on Sundays in March and April."} photos={[p.about]} actions={<><L.Btn href="#contact">{"Register for the scholarship test"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call admissions"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="courses" tone="white">
        <L.H2>{"Courses"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "2-year classroom", text: "For students entering class 11: JEE Main and Advanced over two years.", meta: "₹1,85,000 / year", photo: p.about }, { title: "1-year intensive", text: "For students entering class 12.", meta: "₹1,95,000", photo: p.s.study }, { title: "Dropper batch", text: "Full-day programme for repeaters, with daily tests.", meta: "₹1,75,000", photo: p.hero }, { title: "Foundation (classes 8–10)", text: "Olympiad preparation with JEE basics.", meta: "₹68,000 / year", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><L.H2 sub={"Every course includes printed modules, 120+ tests on our app and monthly parent-teacher meetings. GST extra."}>{"Courses & fees"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["2-year classroom", "For students entering class 11; JEE Main and Advanced", "₹1,85,000 / year"], ["1-year intensive", "For students entering class 12", "₹1,95,000"], ["Dropper batch", "Full-day programme for repeaters, with daily tests", "₹1,75,000"], ["Foundation (classes 8–10)", "Olympiad preparation with JEE basics", "₹68,000 / year"]]} /></div><div className="mt-14"><L.H2>{"Batch timings"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Batch"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Timing"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Where"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Seats"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Morning A"}</th><td className="px-4 py-3 opacity-80">{"Mon – Sat, 7:00 – 10:30 am"}</td><td className="px-4 py-3 opacity-80">{"Kota campus"}</td><td className="px-4 py-3 opacity-80">{"Filling fast"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Evening B"}</th><td className="px-4 py-3 opacity-80">{"Mon – Sat, 4:00 – 7:30 pm"}</td><td className="px-4 py-3 opacity-80">{"Jaipur campus"}</td><td className="px-4 py-3 opacity-80">{"Open"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Target 2027"}</th><td className="px-4 py-3 opacity-80">{"Mon – Sat, 9:00 am – 3:00 pm"}</td><td className="px-4 py-3 opacity-80">{"Kota campus"}</td><td className="px-4 py-3 opacity-80">{"Filling fast"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Weekend"}</th><td className="px-4 py-3 opacity-80">{"Sat – Sun, 9:00 am – 5:00 pm"}</td><td className="px-4 py-3 opacity-80">{"Live online"}</td><td className="px-4 py-3 opacity-80">{"Open"}</td></tr></tbody></table></div><p className="mt-4 text-sm opacity-70">{"Weekend and live-online batches follow the same syllabus and tests."}</p></div></div></L.Section>
      <L.Section id="why" tone="white"><L.Split photo={p.hero}><L.H2>{"What every student gets"}</L.H2><div className="mt-6"><L.Ticks items={["Batches of at most 40, grouped by entrance-test score", "A full-length test every Sunday, with rank and analysis", "Printed modules and 120+ tests on our app", "A doubt desk open every day till 10 pm", "Test scores and attendance in the parent app, plus a monthly mentor meeting"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From students and parents"}</L.H2><div className="mt-10"><L.Reviews items={[["The Sunday tests meant nothing surprised me in January.", "Student, 2-year classroom"], ["The parent app shows his scores and attendance after every test, so we always know where he stands.", "Parent of a class 12 student"], ["The doubt desk at night was what got me through organic chemistry.", "Student, dropper batch"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How big are the batches?", "A maximum of 40 students per batch, grouped by entrance-test score so the pace suits everyone."], ["How will I track my child's progress?", "Test scores, attendance and rank trends appear in the parent app after every weekly test, plus a monthly meeting with the mentor."], ["Is there a refund if we leave?", "Fees are refunded pro rata within the first 30 days, no questions asked."], ["How does the scholarship work?", "Your score in the Apex Scholarship Admission Test decides a scholarship of up to 90% on tuition fees."]]} /></div></L.Section>
      <L.Contact title={"Register for the scholarship test"} sub={"Sundays in March and April, at our centres or online. Free to register; win up to 90% off your fees."} fields={[...nameFields, {"name": "student", "label": "Student's name", "type": "text", "half": true}, {"name": "class", "label": "Current class", "type": "select", "half": true, "options": ["Class 8–10", "Class 11", "Class 12", "12 passed"]}]} submit={"Register free"} success={"You're registered! Your admit card will arrive by SMS and email three days before the test."} />
    </L.Root>
  );
}
