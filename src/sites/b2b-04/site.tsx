import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Nova Polymers, the website: a polymer compounder in Vapi. Clean white and violet, Manrope, a technical supplier layout: grade families, applications, custom-grade development and a datasheet request form. */

const k = realSite({
  to, info, links,
  name: "Nova Polymers",
  sub: "Polymer compounding · Vapi",
  cta: "Request a datasheet",
  head: "font-manrope",
  colors: { ac: "#6d28d9", acDark: "#5821b0", ink: "#150b33", bg: "#fbfaff", soft: "#ede8fb", dark: "#150b33" },
  radius: "12px",
  button: "999px",
  header: "bar",
  top: "60,000 TPA across 9 twin-screw lines · Custom grades in about 21 days · Free 5 kg samples for qualified moulders",
  whatsapp: false,
  about: "A polymer compounder in Vapi, Gujarat: glass-filled and talc-filled PP, engineering nylons and ABS blends, plus custom grades for moulders.",
  where: "GIDC Phase III, Vapi, Gujarat.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "family", label: "Grade family", type: "select" as const, options: ["PP compounds", "Engineering nylons", "ABS & blends", "Custom grades"], defaultValue: (["PP compounds", "Engineering nylons", "ABS & blends", "Custom grades"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "need", label: "I need", type: "select" as const, options: ["Datasheet (TDS/MSDS)", "5 kg sample", "Custom grade discussion"], half: true },
  { name: "volume", label: "Annual volume (tonnes)", type: "number" as const, half: true },
  { name: "part", label: "Part and application", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Request a datasheet or sample"}
    sub={"TDS and MSDS by email within one working day. 5 kg samples dispatched free for qualified moulders."}
    fields={fields(preset)}
    submit={"Send request"}
    success={"Request received. A technical sales engineer will email the documents within one working day."}
    side={<div className="mt-6 rounded-[12px] bg-white p-5"><p className="font-semibold">{"Minimum orders"}</p><p className="mt-1 opacity-75">{"One tonne for standard grades; five tonnes for custom compounds and colour masterbatches."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Polymer compounding · Vapi, Gujarat"} title={"Engineered plastics, tuned to your part."} text={"Custom PP, nylon and ABS compounds for automotive, electrical and consumer moulders, with datasheets in a day and custom grades in about three weeks."} photo={p.gallery[1]} photo2={p.gallery[2]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Request a datasheet"}</k.Btn><k.Btn href={to.services} kind="outline">{"See grades"}</k.Btn></>} note={"Free 5 kg samples for qualified moulders"} />
      <k.Strip items={[["60,000 TPA", "Capacity"], ["9", "Twin-screw lines"], ["21 days", "To a custom grade"], ["1 tonne", "Minimum order, standard grades"]]} />
      <k.Section><k.H2 more={["Grades", to.services]}>{"Grade families"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Grade finder"}</k.H3><div className="mt-4"><k.Table head={["Grade", "Description", "Family"]} rows={[[<b key="t0" className="font-semibold">{"NP-PP 20GF"}</b>, "20% glass-filled PP", "PP compounds"], [<b key="t1" className="font-semibold">{"NP-PP T30"}</b>, "30% talc-filled PP", "PP compounds"], [<b key="t2" className="font-semibold">{"NP-PP IM"}</b>, "Impact-modified PP", "PP compounds"], [<b key="t3" className="font-semibold">{"NP-PA6 30GF"}</b>, "30% glass-filled nylon 6", "Engineering nylons"], [<b key="t4" className="font-semibold">{"NP-PA66 FR"}</b>, "Halogen-free flame-retardant PA66", "Engineering nylons"], [<b key="t5" className="font-semibold">{"NP-PA6 HS"}</b>, "Heat-stabilised PA6", "Engineering nylons"], [<b key="t6" className="font-semibold">{"NP-ABS HG"}</b>, "High-gloss ABS", "ABS & blends"], [<b key="t7" className="font-semibold">{"NP-PC/ABS"}</b>, "PC/ABS alloy", "ABS & blends"], [<b key="t8" className="font-semibold">{"NP-ABS FR"}</b>, "V-0 flame-retardant ABS", "ABS & blends"]]} /></div><p className="mt-3 text-sm opacity-60">{"Technical datasheets and MSDS by email within one working day."}</p></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"A custom grade in about 21 days"}</k.H2><div className="mt-10"><k.Steps items={[["Brief", "Your part, process and target properties."], ["Lab formulation", "Up to three iterations in our test lab."], ["Pilot batch", "A 500 kg pilot lot for your moulding trial."], ["Commercial supply", "Scaled to production once the part is approved."]]} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.s.factory}><k.H2>{"Built for consistency"}</k.H2><div className="mt-6"><k.Ticks items={["Nine twin-screw compounding lines", "In-house lab with over 40 test methods", "Colour, flow and mechanicals matched to your part", "Batch test reports with every lot", "Selected PP grades suitable for food contact, with a declaration on request"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our customers"}</k.H2><div className="mt-10"><k.Reviews items={[["The talc PP grade ran on our existing tools with only minor process changes.", "Process engineer, automotive moulder"], ["Datasheets the same day and a trial lot within a week.", "Purchase manager, appliance maker"], ["Their FR nylon helped us pass our flammability testing.", "R&D lead, electrical components"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Nova Polymers"} crumb={[["About us"]]} photo={p.s.factory} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Compounds made to a specification"}</k.H2>
          <k.Prose className="mt-5"><p>{"Nova Polymers compounds engineering plastics in Vapi, Gujarat, on nine twin-screw lines with a capacity of 60,000 tonnes a year. We supply PP compounds, engineering nylons and ABS blends to automotive, electrical, consumer and medical moulders."}</p><p>{"Our test lab runs over 40 methods. When a standard grade doesn't fit, our formulators match colour, flow and mechanical properties to your part and run a pilot lot on your tool before commercial supply."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["60,000 TPA", "Capacity"], ["9", "Compounding lines"], ["40+", "Test methods"], ["5 kg", "Free samples"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.s.production, p.s.warehouse, p.about]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Grades"} crumb={[["Grades"]]} photo={p.gallery[2]}><p className="mt-4 max-w-xl text-lg text-white/85">{"PP compounds, engineering nylons, ABS blends and custom grade development."}</p></k.Banner>
      <k.Section><div><k.H3>{"Grade finder"}</k.H3><div className="mt-4"><k.Table head={["Grade", "Description", "Family"]} rows={[[<b key="t0" className="font-semibold">{"NP-PP 20GF"}</b>, "20% glass-filled PP", "PP compounds"], [<b key="t1" className="font-semibold">{"NP-PP T30"}</b>, "30% talc-filled PP", "PP compounds"], [<b key="t2" className="font-semibold">{"NP-PP IM"}</b>, "Impact-modified PP", "PP compounds"], [<b key="t3" className="font-semibold">{"NP-PA6 30GF"}</b>, "30% glass-filled nylon 6", "Engineering nylons"], [<b key="t4" className="font-semibold">{"NP-PA66 FR"}</b>, "Halogen-free flame-retardant PA66", "Engineering nylons"], [<b key="t5" className="font-semibold">{"NP-PA6 HS"}</b>, "Heat-stabilised PA6", "Engineering nylons"], [<b key="t6" className="font-semibold">{"NP-ABS HG"}</b>, "High-gloss ABS", "ABS & blends"], [<b key="t7" className="font-semibold">{"NP-PC/ABS"}</b>, "PC/ABS alloy", "ABS & blends"], [<b key="t8" className="font-semibold">{"NP-ABS FR"}</b>, "V-0 flame-retardant ABS", "ABS & blends"]]} /></div><p className="mt-3 text-sm opacity-60">{"Technical datasheets and MSDS by email within one working day."}</p></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Grades", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Request a datasheet"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Built for consistency"}</k.H3><div className="mt-4"><k.Ticks items={["Nine twin-screw compounding lines", "In-house lab with over 40 test methods", "Colour, flow and mechanicals matched to your part", "Batch test reports with every lot", "Selected PP grades suitable for food contact, with a declaration on request"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`np-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other grade families"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"The office is open Monday to Saturday, 9 am – 6 pm. Datasheets are emailed within one working day."} /></k.Section>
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
