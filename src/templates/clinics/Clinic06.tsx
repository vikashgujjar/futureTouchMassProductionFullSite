import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Clarity Eye Centre — an eye centre in Ahmedabad. Realistic one-page site: treatments, fees, a LASIK candidate check, the team, eye care FAQ and an appointment form. Red Hat Display, teal-blue. */

const p = getPhotos("clinic-06");
const L = realLanding({
  name: "Clarity Eye Centre",
  sub: "Eye centre · Navrangpura",
  links: [{ label: "Treatments", href: "#treatments" }, { label: "Fees", href: "#fees" }, { label: "LASIK check", href: "#lasik" }, { label: "FAQ", href: "#faq" }],
  cta: "Book an eye test",
  head: "font-red-hat font-bold",
  body: "font-red-hat",
  colors: { ac: "#0e7490", acDark: "#0b5c73", ink: "#0f1d24", bg: "#ffffff", soft: "#ebf5f8", dark: "#0f1d24" },
  radius: "14px",
  button: "999px",
  phone: "+91 79 2640 1234",
  whatsapp: true,
  address: "C.G. Road, Navrangpura, Ahmedabad 380009",
  hours: [["Mon – Sat", "9 am – 7 pm"], ["Sunday", "Closed"], ["Optical studio", "Mon – Sat, 10 am – 8 pm"]],
  email: "care@clarityeye.in",
  legal: "Clarity Eye Centre",
});

export default function Clinic06() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Eye centre · C.G. Road, Ahmedabad"} title={"See the world in sharp focus."} text={"Comprehensive eye tests, bladeless LASIK, same-day cataract surgery, retina care and an optical studio, with a free LASIK evaluation."} photo={p.hero} actions={<><L.Btn href="#contact">{"Book an eye test"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call the centre"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="treatments" tone="white">
        <L.H2>{"Treatments"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "LASIK & SMILE", text: "Bladeless laser vision correction, after a free 90-minute evaluation.", meta: "From ₹55,000", photo: p.gallery[2] }, { title: "Cataract surgery", text: "Day-care cataract surgery with a choice of lenses, home the same day.", meta: "Home the same day", photo: p.s.consult }, { title: "Retina & glaucoma", text: "OCT scans, injections and laser for diabetic eyes, retina problems and glaucoma.", meta: "OCT on site", photo: p.gallery[5] }, { title: "Children's eye care", text: "Squint, lazy eye and myopia control for growing eyes.", meta: "₹800", photo: p.s.pediatrics }, { title: "Optical studio", text: "Frames, lenses cut in-house, contact lenses and prescription sunglasses.", meta: "Ready in 2 hours", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><L.H2 sub={"EMI available on LASIK and cataract surgery."}>{"Fees"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Comprehensive eye exam", "About 45 minutes", "₹800"], ["LASIK evaluation", "About 90 minutes", "Free"], ["Bladeless LASIK", "Both eyes", "From ₹55,000"], ["SMILE", "Both eyes", "From ₹95,000"], ["Cataract surgery", "Lens options explained at consultation", "Written estimate"], ["Child eye check", "Squint, lazy eye, myopia", "₹800"]]} /></div></L.Section>
      <L.Section id="lasik" tone="white"><L.Split photo={p.s.consult}><L.H2>{"Are you a LASIK candidate?"}</L.H2><div className="mt-6"><L.Ticks items={["You're 18 or older, with a prescription stable for at least a year", "Your power is roughly between −1 and −10", "Your cornea is thick enough; we measure it with topography at the evaluation", "Dry eye, pregnancy or diabetes don't always rule you out, but need checking first"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From patients"}</L.H2><div className="mt-10"><L.Reviews items={[["The evaluation was thorough, and they were honest that SMILE suited me better.", "Parth, Satellite"], ["My mother's cataract surgery was over by lunch and she was home the same day.", "Hetal, Bodakdev"], ["New glasses ready in two hours while I waited.", "Rahul, Navrangpura"]]} /></div><div className="mt-14"><L.H2>{"Your eye care team"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Dr. Harsh Patel", role: "MS (Ophthalmology) · LASIK & cataract", photo: p.team[0] }, { name: "Dr. Riddhi Shah", role: "MS, FRCS · retina & glaucoma", photo: p.team[1] }, { name: "Manav Joshi", role: "Head optometrist", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How often should I get my eyes checked?", "Every two years for most adults, and every year after 40 or if you have diabetes."], ["Will my pupils be dilated?", "Sometimes, for a full retina check. Vision is blurry for 3–4 hours, so bring sunglasses and don't drive."], ["What does LASIK cost?", "Bladeless LASIK from ₹55,000 for both eyes; SMILE from ₹95,000. EMI is available."], ["Is the evaluation really free?", "Yes, and there's no obligation."]]} /></div></L.Section>
      <L.Contact title={"Book an appointment"} sub={"We'll confirm by SMS. If your pupils may be dilated, bring sunglasses and arrange a ride home."} fields={[...nameFields, {"name": "service", "label": "Appointment for", "type": "select", "half": true, "options": ["Routine eye test", "LASIK", "Cataract surgery", "Retina & glaucoma", "Children's eye care", "Optical studio"]}, {"name": "date", "label": "Date", "type": "date", "half": true}]} submit={"Confirm appointment"} success={"You're booked. Please avoid driving after a dilated eye exam. Details sent by SMS."} />
    </L.Root>
  );
}
