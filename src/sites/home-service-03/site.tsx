import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* CoolAir HVAC, the website: an AC service and repair company in Hyderabad. Cool white and royal blue, Sora headings, a practical layout: service prices, AMC plans, warning signs and a technician booking form. */

const k = realSite({
  to, info, links,
  name: "CoolAir",
  sub: "AC service & repair · Hyderabad",
  cta: "Book a technician",
  head: "font-sora",
  colors: { ac: "#1d4ed8", acDark: "#173fae", ink: "#0b1d3d", bg: "#f5f8ff", soft: "#e3ebfd", dark: "#0b1d3d" },
  radius: "12px",
  button: "10px",
  header: "bar",
  top: "Open 7 days, 8 am – 9 pm · Visiting charge ₹299, waived if you go ahead · Homes and offices",
  whatsapp: true,
  about: "An AC service company in Hyderabad: same-day repairs, jet-pump cleaning, gas charging, installation and annual maintenance for homes and offices.",
  where: "Jubilee Hills; technicians across Hyderabad and Secunderabad.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Service", type: "select" as const, options: ["AC repair", "Jet-pump deep clean", "Gas charging", "Installation", "AMC plans"], defaultValue: (["AC repair", "Jet-pump deep clean", "Gas charging", "Installation", "AMC plans"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "problem", label: "Problem", type: "select" as const, options: ["Not cooling", "Water leaking", "Noise or smell", "Not turning on", "Routine service", "New installation"], half: true },
  { name: "units", label: "Number of ACs", type: "number" as const, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "address", label: "Address", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a technician"}
    sub={"Visiting charge ₹299, waived if you go ahead with the repair. Your technician's name and arrival time come by SMS."}
    fields={fields(preset)}
    submit={"Book technician"}
    success={"Booked. Your technician's name and arrival time will arrive by SMS."}
    side={<div className="mt-6 rounded-[12px] bg-white p-5"><p className="font-semibold">{"Same-day visits"}</p><p className="mt-1 opacity-75">{"Book before 2 pm and we'll aim to visit the same day."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Service prices"} items={[["Visit and diagnosis", "Waived if you go ahead with the repair", "₹299"], ["Jet-pump deep clean", "Split AC, indoor and outdoor unit", "₹649"], ["Window AC service", "Filter, coil and drain", "₹499"], ["Gas charging", "After leak test, with pressure readings on the invoice", "From ₹2,200"], ["Split AC installation", "With up to 3 m copper piping", "₹1,499"], ["Uninstallation", "Gas saved in the outdoor unit", "₹599"]]} note={"Spare parts are extra and quoted before fitting. Prices include GST."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"AC service & repair · Hyderabad"} title={"Same-day AC repair, with the price before the work."} text={"Repairs, deep cleaning, gas charging and installation for split, window and cassette ACs of all major brands, at home or at the office."} photo={p.gallery[2]} photo2={p.gallery[1]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a technician"}</k.Btn><k.Btn href={to.services} kind="outline">{"See AMC plans"}</k.Btn></>} note={"Book before 2 pm for a same-day visit"} />
      <k.Strip items={[["₹299", "Visiting charge, waived on repair"], ["Same day", "Book before 2 pm"], ["From ₹1,499", "AMC per AC a year"], ["7 days", "8 am – 9 pm"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Services & prices", to.services]}>{"Services"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section><div><k.H3>{"Annual maintenance contracts"}</k.H3><div className="mt-4"><k.Table head={["Plan", "Includes", "Price"]} rows={[[<b key="t0" className="font-semibold">{"Basic"}</b>, "2 preventive services, free gas leak check, 10% off spares", "₹1,499 per AC a year"], [<b key="t1" className="font-semibold">{"Comprehensive"}</b>, "3 services including a jet wash, gas top-up, spares and PCB covered, 4-hour response", "₹3,999 per AC a year"], [<b key="t2" className="font-semibold">{"Commercial"}</b>, "VRF, ducted and chillers, monthly visits, energy report, 2-hour response", "Quoted after a site survey"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[0]}><k.H2>{"Signs your AC needs a service"}</k.H2><div className="mt-6"><k.Ticks items={["Weak cooling: the room takes more than 30 minutes to cool", "Water dripping from the indoor unit, usually a blocked drain pipe", "Rattling, buzzing or squealing from either unit", "A bad smell when the AC starts", "Power bills higher than last summer"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"How a repair visit works"}</k.H2><div className="mt-10"><k.Steps items={[["Book a slot", "Online, by phone or WhatsApp. Same day if you book before 2 pm."], ["Diagnosis", "The technician checks the unit and tells you the problem and the price."], ["Repair", "With your go-ahead, fixed on the spot in most cases."], ["Invoice", "Parts, gas readings and warranty on one invoice."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our customers"}</k.H2><div className="mt-10"><k.Reviews items={[["AC stopped cooling at 3 pm in May. Technician was here by 6 and it was fixed the same evening.", "Harsha, Madhapur"], ["They found a small gas leak and fixed it instead of just topping up. Fair price.", "Nikhil, Kondapur"], ["We have all eleven office ACs on their AMC. No chasing needed.", "Office manager, Banjara Hills"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About CoolAir"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[4]}>
          <k.H2>{"Fix it properly, the first time"}</k.H2>
          <k.Prose className="mt-5"><p>{"CoolAir services and repairs air conditioners across Hyderabad, from single split ACs in apartments to VRF and ducted systems in offices. Our technicians are trained on all major brands and carry common spares, so most problems are fixed on the first visit."}</p><p>{"We never top up gas without finding the leak first, we show you the pressure readings on your invoice, and every repair comes with a 30-day service warranty."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["7 days", "Open every week"], ["Same day", "Repairs before 2 pm"], ["30 days", "Service warranty"], ["All brands", "Split, window, cassette, VRF"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[5], p.gallery[4], p.s.hvac]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & prices"} crumb={[["Services & prices"]]} photo={p.gallery[5]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Repairs, deep cleaning, gas charging, installation and annual maintenance."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Annual maintenance contracts"}</k.H3><div className="mt-4"><k.Table head={["Plan", "Includes", "Price"]} rows={[[<b key="t0" className="font-semibold">{"Basic"}</b>, "2 preventive services, free gas leak check, 10% off spares", "₹1,499 per AC a year"], [<b key="t1" className="font-semibold">{"Comprehensive"}</b>, "3 services including a jet wash, gas top-up, spares and PCB covered, 4-hour response", "₹3,999 per AC a year"], [<b key="t2" className="font-semibold">{"Commercial"}</b>, "VRF, ducted and chillers, monthly visits, energy report, 2-hour response", "Quoted after a site survey"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a technician"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How a repair visit works"}</k.H3><div className="mt-4"><k.Steps items={[["Book a slot", "Online, by phone or WhatsApp. Same day if you book before 2 pm."], ["Diagnosis", "The technician checks the unit and tells you the problem and the price."], ["Repair", "With your go-ahead, fixed on the spot in most cases."], ["Invoice", "Parts, gas readings and warranty on one invoice."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ca-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.tall} />
      <k.Section><k.ContactCards note={"Open 7 days, 8 am – 9 pm. Book before 2 pm for a same-day visit."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[1]} />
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
