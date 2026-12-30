import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Ironworks Fabrication, the website: a structural steel fabricator in Pune. Off-white, black and rust, Archivo, a contractor layout: capabilities, shop facilities, drawing-to-bolt-up process, project list and a quote form. */

const k = realSite({
  to, info, links,
  name: "Ironworks",
  sub: "Structural steel · Since 1991",
  cta: "Send drawings for a quote",
  head: "font-archivo",
  colors: { ac: "#b4501a", acDark: "#924115", ink: "#141210", bg: "#f6f4f1", soft: "#ebe5de", dark: "#141210" },
  radius: "2px",
  button: "2px",
  header: "dark",
  top: "Tonnage estimate in 3 days · Firm price and schedule in 7 · Own erection crews and cranes",
  whatsapp: false,
  about: "A structural steel fabricator and erector in Talegaon, Pune since 1991: pre-engineered buildings, heavy structurals, crane girders, towers, pipe racks and bridges.",
  where: "Talegaon MIDC, Pune.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "type", label: "Structure", type: "select" as const, options: ["Pre-engineered buildings", "Heavy structurals & crane girders", "Towers & pipe racks", "Galvanising", "Bridge / foot-over bridge"], defaultValue: (["Pre-engineered buildings", "Heavy structurals & crane girders", "Towers & pipe racks", "Galvanising", "Bridge / foot-over bridge"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "tonnes", label: "Approximate tonnage", type: "number" as const, half: true },
  { name: "site", label: "Site location", type: "text" as const, half: true },
  { name: "drawings", label: "Drawings link and notes", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Send us your drawings"}
    sub={"Tonnage estimate in 3 days. Firm price with a fabrication and erection schedule in 7."}
    fields={fields(preset)}
    submit={"Request quote"}
    success={"Drawings received. Our estimating team will send a tonnage estimate within 3 working days."}
    side={<div className="mt-6 rounded-[2px] bg-white p-5"><p className="font-semibold">{"Stock we cut"}</p><p className="mt-1 opacity-75">{"MS plate 6–100 mm, ISMB and ISMC sections, angles, hollow sections and SS 304/316."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Structural steel fabrication & erection · Since 1991"} title={"Steel structures, from drawing to bolt-up."} text={"Detailing, fabrication, galvanising and erection of pre-engineered buildings, heavy structurals, towers and bridges, with our own crews and cranes."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Send drawings for a quote"}</k.Btn><k.Btn href={to.services} kind="ghost">{"Our capabilities"}</k.Btn></>} />
      <k.Strip items={[["1991", "Fabricating since"], ["1,80,000 sq ft", "Shop, 3 bays"], ["250 t", "Crane capacity on site"], ["7 days", "Firm price and schedule"]]} />
      <k.Section><k.H2 more={["Capabilities", to.services]}>{"What we build"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"From drawing to bolt-up"}</k.H2><div className="mt-10"><k.Steps items={[["Detailing", "3D models, shop drawings and NC files from your design."], ["Fabrication", "CNC beam drilling, plasma cutting and qualified welders."], ["Surface", "Shot blasting, hot-dip galvanising or 3-coat paint systems."], ["Erection", "Our own crews and cranes up to 250 t, on any site."]]} /></div></k.Section>
      <k.Section><div><k.H3>{"The shop floor"}</k.H3><div className="mt-4"><k.Table head={["Facility", "Details"]} rows={[[<b key="t0" className="font-semibold">{"Shop area"}</b>, "1,80,000 sq ft, 3 bays"], [<b key="t1" className="font-semibold">{"EOT cranes"}</b>, "12, up to 40 t"], [<b key="t2" className="font-semibold">{"Beam line"}</b>, "CNC drilling and sawing"], [<b key="t3" className="font-semibold">{"Welding"}</b>, "SAW, MIG and FCAW, by qualified welders"], [<b key="t4" className="font-semibold">{"Galvanising kettle"}</b>, "13 m × 1.8 m × 2.6 m"], [<b key="t5" className="font-semibold">{"Surface"}</b>, "Shot blasting and 3-coat paint systems"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[3]}><k.H2>{"Safety first, every shift"}</k.H2><div className="mt-6"><k.Ticks items={["Toolbox talk at the start of every shift", "Harnesses and lifelines for all work at height", "Lifting plans for every crane lift", "Welding fume extraction in every bay", "Lost-time injuries reported and reviewed monthly"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["Tonnage estimate in three days and the final weight came within a few percent.", "Project manager, industrial developer"], ["Their erection crew finished the crane girders over a single plant shutdown.", "Engineering head, auto plant, Chakan"], ["Galvanised tower sections arrived in sequence, ready to bolt.", "Projects lead, telecom infrastructure"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Ironworks"} crumb={[["About us"]]} photo={p.tall} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Fabricators and erectors since 1991"}</k.H2>
          <k.Prose className="mt-5"><p>{"Ironworks has fabricated and erected structural steel from Talegaon, Pune since 1991. Our 1,80,000 sq ft shop has three bays, twelve overhead cranes, a CNC beam line and our own galvanising kettle."}</p><p>{"We take projects from your design drawings to bolt-up on site: detailing in 3D, fabrication, surface protection and erection with our own crews and cranes. A tonnage estimate comes within 3 days of receiving drawings, and a firm price with a schedule within 7."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["1991", "Founded"], ["12", "Overhead cranes"], ["13 m", "Galvanising kettle"], ["250 t", "Erection cranes"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[4], p.gallery[1], p.cta]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Capabilities"} crumb={[["Capabilities"]]} photo={p.gallery[4]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Pre-engineered buildings, heavy structurals and crane girders, towers and pipe racks, and galvanising."}</p></k.Banner>
      <k.Section><div><k.H3>{"The shop floor"}</k.H3><div className="mt-4"><k.Table head={["Facility", "Details"]} rows={[[<b key="t0" className="font-semibold">{"Shop area"}</b>, "1,80,000 sq ft, 3 bays"], [<b key="t1" className="font-semibold">{"EOT cranes"}</b>, "12, up to 40 t"], [<b key="t2" className="font-semibold">{"Beam line"}</b>, "CNC drilling and sawing"], [<b key="t3" className="font-semibold">{"Welding"}</b>, "SAW, MIG and FCAW, by qualified welders"], [<b key="t4" className="font-semibold">{"Galvanising kettle"}</b>, "13 m × 1.8 m × 2.6 m"], [<b key="t5" className="font-semibold">{"Surface"}</b>, "Shot blasting and 3-coat paint systems"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Capabilities", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Send drawings for a quote"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"From drawing to bolt-up"}</k.H3><div className="mt-4"><k.Steps items={[["Detailing", "3D models, shop drawings and NC files from your design."], ["Fabrication", "CNC beam drilling, plasma cutting and qualified welders."], ["Surface", "Shot blasting, hot-dip galvanising or 3-coat paint systems."], ["Erection", "Our own crews and cranes up to 250 t, on any site."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`iw-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other capabilities"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"The office is open Monday to Saturday, 9 am – 6 pm. Send drawings any time for a tonnage estimate."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[0]} />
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
