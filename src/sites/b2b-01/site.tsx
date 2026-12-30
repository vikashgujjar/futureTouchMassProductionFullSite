import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Apex Precision Engineering, the website: a precision CNC machining shop in Pune. Light steel grey and engineering blue, Space Grotesk, a supplier layout: capabilities, machine list, quality, drawing-to-dispatch steps and an RFQ form. */

const k = realSite({
  to, info, links,
  name: "Apex Precision",
  sub: "CNC machining · Chakan, Pune",
  cta: "Submit an RFQ",
  head: "font-space-grotesk",
  colors: { ac: "#1f4e79", acDark: "#173c5e", ink: "#14181c", bg: "#f5f7f9", soft: "#e5eaf0", dark: "#14181c" },
  radius: "6px",
  button: "4px",
  header: "bar",
  top: "Quotes in 48 hours · Prototype to 50,000-part runs · All drawings covered by our NDA",
  whatsapp: false,
  about: "A precision CNC machining shop in Chakan, Pune: 5-axis milling, mill-turn and Swiss turning, laser cutting and finishing, from prototypes to production runs.",
  where: "MIDC Chakan Phase II, Pune.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "capability", label: "Process", type: "select" as const, options: ["5-axis milling", "Mill-turn & Swiss", "Laser & sheet metal", "Finishing & assembly", "Not sure"], defaultValue: (["5-axis milling", "Mill-turn & Swiss", "Laser & sheet metal", "Finishing & assembly", "Not sure"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "material", label: "Material", type: "select" as const, options: ["Aluminium 6061 / 7075", "Stainless 304 / 316 / 17-4", "Titanium Gr 5", "Inconel 718", "Engineering plastics"], half: true },
  { name: "qty", label: "Quantity", type: "number" as const, half: true },
  { name: "drawing", label: "Drawing link and notes", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Request for quotation"}
    sub={"Share a drawing link (STEP, IGES or PDF) with quantities. All files are covered by our standard NDA."}
    fields={fields(preset)}
    submit={"Submit RFQ"}
    success={"RFQ logged. An applications engineer will review your drawing and send a quote within 48 hours."}
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">{"Quote in 48 hours"}</p><p className="mt-1 opacity-75">{"With design-for-manufacture feedback within 24 hours."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Precision CNC machining · Chakan, Pune"} title={"Precision parts to ±0.005 mm, quoted in 48 hours."} text={"Prototype to production runs of up to 50,000 parts for automotive, aerospace, medical and energy customers, machined in aluminium, stainless, titanium, Inconel and plastics."} photo={p.hero} photo2={p.gallery[4]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Submit an RFQ"}</k.Btn><k.Btn href={to.services} kind="outline">{"See capabilities"}</k.Btn></>} note={"DFM feedback within 24 hours of your RFQ"} />
      <k.Strip items={[["±0.005 mm", "Tightest tolerance"], ["42", "CNC machines"], ["48 hours", "Quote turnaround"], ["7 days", "Typical lead time"]]} />
      <k.Section><k.H2 more={["Capabilities", to.services]}>{"Capabilities"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Machine list"}</k.H3><div className="mt-4"><k.Table head={["Machine", "Envelope (mm)", "Tolerance (mm)"]} rows={[[<b key="t0" className="font-semibold">{"5-axis vertical machining centre"}</b>, "650 × 650 × 560", "±0.005"], [<b key="t1" className="font-semibold">{"Mill-turn centre"}</b>, "Ø658 × 1,519", "±0.008"], [<b key="t2" className="font-semibold">{"3-axis vertical machining centre"}</b>, "1,270 × 508 × 635", "±0.010"], [<b key="t3" className="font-semibold">{"Swiss-type lathe"}</b>, "Ø32 bar", "±0.005"], [<b key="t4" className="font-semibold">{"Fibre laser"}</b>, "3,000 × 1,500", "±0.050"], [<b key="t5" className="font-semibold">{"Coordinate measuring machine"}</b>, "700 × 1,000 × 600", "1.8 µm"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[2]}><k.H2>{"Measured, not assumed"}</k.H2><div className="mt-6"><k.Ticks items={["100% CMM inspection on critical features", "First-article reports with every new part", "Mill test certificates and heat numbers traced to each serialised part", "Documented quality system, audited every year", "Materials: aluminium, stainless, titanium, Inconel, PEEK and brass"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"From drawing to dispatch"}</k.H2><div className="mt-10"><k.Steps items={[["Drawing review", "DFM feedback within 24 hours of your RFQ."], ["First article", "Sample parts with a full dimensional report."], ["Production", "SPC on critical dimensions, every batch."], ["Dispatch", "Packed to spec with a certificate of conformity and material certificates."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our customers"}</k.H2><div className="mt-10"><k.Reviews items={[["First articles came with a complete report and every dimension in tolerance.", "Supplier quality lead, automotive Tier-1"], ["Their DFM notes cut a setup out of our manifold design.", "Design engineer, hydraulics OEM"], ["Reliable on lead times, which is what matters to our line.", "Purchase manager, energy equipment"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Apex"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.s.machinery}>
          <k.H2>{"A machine shop run by engineers"}</k.H2>
          <k.Prose className="mt-5"><p>{"Apex Precision Engineering machines precision components in a 68,000 sq ft plant in Chakan, Pune. Forty-two CNC machines run three shifts, six days a week, from 5-axis milling and mill-turn to Swiss-type turning and fibre laser cutting."}</p><p>{"Every RFQ is reviewed by an applications engineer, who sends design-for-manufacture feedback within a day. Critical features are measured on a coordinate measuring machine, and every part can be traced back to its material heat number."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["42", "CNC machines"], ["68,000 sq ft", "Plant"], ["3 shifts", "24 × 6"], ["Ø1–300 mm", "Turning range"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.gallery[3], p.gallery[5]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Capabilities"} crumb={[["Capabilities"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"5-axis milling, mill-turn and Swiss turning, laser and sheet metal, and finishing."}</p></k.Banner>
      <k.Section><div><k.H3>{"Machine list"}</k.H3><div className="mt-4"><k.Table head={["Machine", "Envelope (mm)", "Tolerance (mm)"]} rows={[[<b key="t0" className="font-semibold">{"5-axis vertical machining centre"}</b>, "650 × 650 × 560", "±0.005"], [<b key="t1" className="font-semibold">{"Mill-turn centre"}</b>, "Ø658 × 1,519", "±0.008"], [<b key="t2" className="font-semibold">{"3-axis vertical machining centre"}</b>, "1,270 × 508 × 635", "±0.010"], [<b key="t3" className="font-semibold">{"Swiss-type lathe"}</b>, "Ø32 bar", "±0.005"], [<b key="t4" className="font-semibold">{"Fibre laser"}</b>, "3,000 × 1,500", "±0.050"], [<b key="t5" className="font-semibold">{"Coordinate measuring machine"}</b>, "700 × 1,000 × 600", "1.8 µm"]]} /></div></div></k.Section>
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
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Submit an RFQ"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Measured, not assumed"}</k.H3><div className="mt-4"><k.Ticks items={["100% CMM inspection on critical features", "First-article reports with every new part", "Mill test certificates and heat numbers traced to each serialised part", "Documented quality system, audited every year", "Materials: aluminium, stainless, titanium, Inconel, PEEK and brass"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ap-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other capabilities"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.machinery} />
      <k.Section><k.ContactCards note={"The office is open Monday to Saturday, 9 am – 6 pm. RFQs are answered within 48 hours."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[5]} />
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
