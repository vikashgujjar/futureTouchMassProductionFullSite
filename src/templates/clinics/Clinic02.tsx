import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* PathLab Diagnostics — a diagnostics lab with home collection across Mumbai. Realistic one-page site: services, test and package prices, the sample journey, reviews, preparation FAQ and a collection form. Manrope, teal. */

const p = getPhotos("clinic-02");
const L = realLanding({
  name: "PathLab",
  sub: "Diagnostics · Mumbai",
  links: [{ label: "Services", href: "#services" }, { label: "Tests & packages", href: "#tests" }, { label: "Sample journey", href: "#journey" }, { label: "FAQ", href: "#faq" }],
  cta: "Book home collection",
  head: "font-manrope font-bold",
  body: "font-manrope",
  colors: { ac: "#0f766e", acDark: "#0b5a54", ink: "#0f1f1e", bg: "#ffffff", soft: "#edf6f5", dark: "#0f1f1e" },
  radius: "10px",
  button: "8px",
  phone: "1800 210 4455",
  whatsapp: true,
  address: "Central lab, MIDC, Andheri East, Mumbai 400093",
  hours: [["Home collection", "6 am – 11 am, every day"], ["Collection centres", "7 am – 8 pm"], ["Helpline", "7 am – 10 pm (toll-free)"]],
  email: "care@pathlab.in",
  legal: "PathLab Diagnostics",
});

export default function Clinic02() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Diagnostics · home collection across Mumbai"} title={"Blood tests at home, reports by evening."} text={"Book online, get a trained phlebotomist at your door from 6 am, and receive pathologist-signed reports on WhatsApp, usually the same day."} photos={[p.gallery[0]]} actions={<><L.Btn href="#contact">{"Book home collection"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call toll-free"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"How we can help"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Blood tests", text: "Over 1,200 tests, from a CBC to vitamin D, with most reports the same day.", meta: "From ₹99", photo: p.s.lab }, { title: "Health packages", text: "Essential, Comprehensive and Heart Plus check-ups, collected at home.", meta: "From ₹999", photo: p.gallery[3] }, { title: "Home collection", text: "A trained phlebotomist at your door in a 30-minute slot from 6 am.", meta: "Free above ₹999", photo: p.cta }]} /></div>
      </L.Section>
      <L.Section id="tests" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"Popular tests"}</L.H2><div className="mt-6"><L.PriceList items={[["Complete Blood Count (CBC)", "Report in about 6 hours", "₹349"], ["Fasting Blood Sugar", "Fasting needed", "₹99"], ["HbA1c (3-month sugar)", "No fasting", "₹449"], ["Lipid Profile", "10–12 hours fasting", "₹549"], ["Thyroid Profile (T3, T4, TSH)", "Morning sample is best", "₹499"], ["Liver Function Test", "Fasting needed", "₹649"], ["Kidney Function Test", "No fasting", "₹599"], ["Vitamin D (25-OH)", "Report in 24 hours", "₹1,199"], ["Vitamin B12", "Report in 24 hours", "₹899"]]} note={"Prices include GST. Free home collection on orders above ₹999."} /></div></div><div><L.H2>{"Health packages"}</L.H2><div className="mt-6"><L.PriceList items={[["Essential", "38 · CBC, sugar, lipid, liver, kidney, urine", "₹999"], ["Comprehensive", "72 · Essential + thyroid, HbA1c, vitamin D & B12, iron", "₹1,999"], ["Heart Plus", "54 · Lipid ratios, hs-CRP, homocysteine, ECG at home", "₹2,799"]]} note={""} /></div></div></div></L.Section>
      <L.Section id="journey" tone="white"><L.H2>{"Your sample's journey"}</L.H2><div className="mt-8"><L.Ticks cols items={["Collection: A phlebotomist at your door in a 30-minute slot, with sealed, barcoded kits.", "Cold chain: Tubes travel in a 2–8 °C box, tracked to the lab.", "Analysis: Automated analysers with quality controls on every run.", "Report: A pathologist-signed PDF on WhatsApp and email."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our patients"}</L.H2><div className="mt-10"><L.Reviews items={[["Phlebotomist arrived at 6:45 am, quick and gentle. Report came by 5 pm.", "Sunil, Andheri"], ["Booked the Comprehensive package for my parents. Clear report, easy to share with the doctor.", "Pooja, Thane"], ["The preparation instructions were simple and the slot was on time.", "Arjun, Powai"]]} /></div><div className="mt-14"><L.H2>{"Who looks after your samples"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Dr. Meenal Shah", role: "Consultant pathologist", photo: p.team[1] }, { name: "Rohan Pillai", role: "Home collection lead", photo: p.team[0] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How long should I fast?", "10 to 12 hours for glucose and lipid tests. Plain water is fine and helps the draw."], ["Should I take my thyroid tablet?", "Take it after the sample is drawn, unless your doctor says otherwise."], ["How do I collect a urine sample?", "A mid-stream, first-morning sample in the sterile container we give you."], ["When will I get my report?", "Most routine reports arrive the same day on WhatsApp and email."]]} /></div></L.Section>
      <L.Contact title={"Book a home collection"} sub={"Pick a morning slot. Your phlebotomist's details arrive by SMS the evening before."} fields={[...nameFields, {"name": "tests", "label": "Tests or package", "type": "select", "half": true, "options": ["Blood tests", "Health packages", "Home collection", "Not sure, please call me"]}, {"name": "slot", "label": "Slot", "type": "select", "half": true, "options": ["6:00 – 7:00 am", "7:00 – 8:00 am", "8:00 – 9:00 am", "9:00 – 11:00 am"]}]} submit={"Confirm collection"} success={"Collection booked. Your phlebotomist's details will arrive by SMS."} />
    </L.Root>
  );
}
