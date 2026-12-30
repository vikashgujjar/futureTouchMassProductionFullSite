import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* PathLab Diagnostics, the website: a diagnostics lab with home collection across Mumbai. Clinical white and cobalt, IBM Plex Sans, a lab layout: test prices, packages, preparation and a collection booking form. */

const k = realSite({
  to, info, links,
  name: "PathLab",
  sub: "Diagnostics · Mumbai",
  cta: "Book home collection",
  head: "font-plex-sans",
  colors: { ac: "#1554e5", acDark: "#0f41b8", ink: "#0a1a3a", bg: "#f7f9fd", soft: "#e7eefc", dark: "#0a1a3a" },
  radius: "8px",
  button: "6px",
  header: "bar",
  top: "Home collection from 6 am · Free on orders above ₹999 · 42 collection centres in Mumbai",
  whatsapp: true,
  about: "A diagnostics lab in Mumbai with home sample collection, 42 collection centres and pathologist-signed reports on WhatsApp.",
  where: "Central lab in Andheri East, with collection centres across Mumbai.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "tests", label: "Tests or package", type: "select" as const, options: ["Blood tests", "Health packages", "Home collection", "Not sure, please call me"], defaultValue: (["Blood tests", "Health packages", "Home collection", "Not sure, please call me"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "slot", label: "Slot", type: "select" as const, options: ["6:00 – 7:00 am", "7:00 – 8:00 am", "8:00 – 9:00 am", "9:00 – 11:00 am"], half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "people", label: "Number of people", type: "number" as const, half: true },
  { name: "address", label: "Collection address", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a home collection"}
    sub={"Pick a morning slot. Your phlebotomist's details arrive by SMS the evening before."}
    fields={fields(preset)}
    submit={"Confirm collection"}
    success={"Collection booked. Your phlebotomist's details will arrive by SMS."}
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><p className="font-semibold">{"Free collection"}</p><p className="mt-1 opacity-75">{"Home collection is free on orders above ₹999; below that it's ₹150."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Popular tests"} items={[["Complete Blood Count (CBC)", "Report in about 6 hours", "₹349"], ["Fasting Blood Sugar", "Fasting needed", "₹99"], ["HbA1c (3-month sugar)", "No fasting", "₹449"], ["Lipid Profile", "10–12 hours fasting", "₹549"], ["Thyroid Profile (T3, T4, TSH)", "Morning sample is best", "₹499"], ["Liver Function Test", "Fasting needed", "₹649"], ["Kidney Function Test", "No fasting", "₹599"], ["Vitamin D (25-OH)", "Report in 24 hours", "₹1,199"], ["Vitamin B12", "Report in 24 hours", "₹899"]]} note={"Prices include GST. Free home collection on orders above ₹999."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Home collection from 6 am · Mumbai"} title={"Accurate reports, on time, from your doorstep."} text={"Book blood tests and health packages online, get a trained phlebotomist at your door from 6 am, and receive pathologist-signed reports on WhatsApp, usually the same day."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book home collection"}</k.Btn><k.Btn href={to.services} kind="outline">{"See tests & prices"}</k.Btn></>} note={"Free home collection on orders above ₹999"} />
      <k.Strip items={[["From ₹99", "Fasting blood sugar"], ["6 – 11 am", "Home collection slots"], ["Same day", "Most reports"], ["42", "Collection centres"]]} />
      <k.Section tone="white"><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Health packages"}</k.H3><div className="mt-4"><k.Table head={["Package", "Tests", "Includes", "Price"]} rows={[[<b key="t0" className="font-semibold">{"Essential"}</b>, "38", "CBC, sugar, lipid, liver, kidney, urine", "₹999"], [<b key="t1" className="font-semibold">{"Comprehensive"}</b>, "72", "Essential + thyroid, HbA1c, vitamin D & B12, iron", "₹1,999"], [<b key="t2" className="font-semibold">{"Heart Plus"}</b>, "54", "Lipid ratios, hs-CRP, homocysteine, ECG at home", "₹2,799"]]} /></div></div></div></k.Section>
      <k.Section><k.H2 more={["Tests & packages", to.services]}>{"How we can help"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"Your sample's journey"}</k.H2><div className="mt-10"><k.Steps items={[["Collection", "A phlebotomist at your door in a 30-minute slot, with sealed, barcoded kits."], ["Cold chain", "Tubes travel in a 2–8 °C box, tracked to the lab."], ["Analysis", "Automated analysers with quality controls on every run."], ["Report", "A pathologist-signed PDF on WhatsApp and email."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our patients"}</k.H2><div className="mt-10"><k.Reviews items={[["Phlebotomist arrived at 6:45 am, quick and gentle. Report came by 5 pm.", "Sunil, Andheri"], ["Booked the Comprehensive package for my parents. Clear report, easy to share with the doctor.", "Pooja, Thane"], ["The preparation instructions were simple and the slot was on time.", "Arjun, Powai"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About PathLab"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>{"Quality you can check"}</k.H2>
          <k.Prose className="mt-5"><p>{"PathLab is a diagnostics laboratory with a central lab in Andheri East and 42 collection centres across Mumbai. Every analyser is calibrated daily, every batch runs with internal quality controls, and we take part in external proficiency testing."}</p><p>{"Every report is checked and signed by a pathologist before it reaches you, and our helpline can explain what a result means and when to see your doctor."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["1,200+", "Tests available"], ["42", "Collection centres"], ["6 am", "First home collection"], ["Signed", "By a pathologist"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Who looks after your samples"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Meenal Shah", role: "Consultant pathologist", photo: p.team[1] }, { name: "Rohan Pillai", role: "Home collection lead", photo: p.team[0] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Tests & packages"} crumb={[["Tests & packages"]]} photo={p.s.lab}><p className="mt-4 max-w-xl text-lg text-white/85">{"Individual tests, health packages and home collection, with clear preparation instructions."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Health packages"}</k.H3><div className="mt-4"><k.Table head={["Package", "Tests", "Includes", "Price"]} rows={[[<b key="t0" className="font-semibold">{"Essential"}</b>, "38", "CBC, sugar, lipid, liver, kidney, urine", "₹999"], [<b key="t1" className="font-semibold">{"Comprehensive"}</b>, "72", "Essential + thyroid, HbA1c, vitamin D & B12, iron", "₹1,999"], [<b key="t2" className="font-semibold">{"Heart Plus"}</b>, "54", "Lipid ratios, hs-CRP, homocysteine, ECG at home", "₹2,799"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Tests & packages", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book home collection"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Your sample's journey"}</k.H3><div className="mt-4"><k.Steps items={[["Collection", "A phlebotomist at your door in a 30-minute slot, with sealed, barcoded kits."], ["Cold chain", "Tubes travel in a 2–8 °C box, tracked to the lab."], ["Analysis", "Automated analysers with quality controls on every run."], ["Report", "A pathologist-signed PDF on WhatsApp and email."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`pl-${s.slug}`} items={s.faq} /></div></div>
        <div className="mt-12 rounded-[var(--r)] bg-[var(--soft)] p-5 text-sm"><p className="font-semibold">{"Before your test"}</p><p className="mt-1 opacity-80">{"Fasting tests need 10–12 hours without food; plain water is fine. Keep taking your regular medicines unless your doctor has told you otherwise, and tell the phlebotomist what you take."}</p></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"More from PathLab"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note={"Home collection 6 – 11 am every day. Helpline 7 am – 10 pm on our toll-free number."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[2]} />
      <k.Section narrow><k.FaqGroups groups={Object.entries(faq)} /></k.Section>
      {book()}
    </k.Page>
  );
}

const site: SiteModule = {
  pages: {
    home: Home, about: About, services: Services, service: ServiceDetail, contact: Contact, faq: FaqPage,
    privacy: () => <k.Legal current="privacy" title="Privacy policy" sections={privacyPolicy(info)} />,
    terms: () => <k.Legal current="terms" title="Terms & conditions" sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};
export default site;
