import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { exhibits, faq, info, links, p, services, team, to, volumes, type Service } from "./data";

/* Heritage Restorations, the website: a family classic-car restoration workshop in Kolkata.
   Cream and bottle green, Marcellus + EB Garamond, a quiet, traditional layout with a centred header. */

const k = realSite({
  to, info, links,
  name: "Heritage Restorations",
  sub: "Classic car restoration · Kolkata",
  cta: "Enquire about your car",
  head: "font-marcellus",
  colors: { ac: "#2f4a3a", acDark: "#22382b", ink: "#1f1b16", bg: "#f6f1e7", soft: "#ece4d3", dark: "#1d2620" },
  radius: "2px",
  button: "2px",
  header: "center",
  top: "Workshop visits Tue – Sat, 11 am – 5 pm, by appointment",
  about: "A family workshop in Topsia restoring classic and vintage motorcars, run by the Basu family. Every hour and part recorded in the ledger.",
  where: "Topsia Road South, near the Science City crossing.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "car", label: "Make, model and year", type: "text" as const, half: true },
  { name: "service", label: "Work you're considering", type: "select" as const, options: [...services.map((s) => s.name), "Not sure yet"], defaultValue: preset ?? services[0].name, half: true },
  { name: "where", label: "Where is the car now?", type: "text" as const, half: true },
  { name: "visit", label: "Would you like to visit?", type: "select" as const, options: ["Yes, arrange a visit", "Not yet, write to me first"], half: true },
  { name: "notes", label: "Tell us about the car and its story", type: "textarea" as const, rows: 4 },
];
const book = (preset?: string) => (
  <k.Book
    title="Enquire about your car"
    sub="Tell us about your motorcar. Mr. Basu reads every enquiry and replies personally, usually within the week."
    fields={fields(preset)}
    submit="Send enquiry"
    success="Thank you. Mr. Basu will reply personally within the week."
    side={<div className="mt-6 border-t border-[#1f1b16]/15 pt-5"><p className="font-semibold">Or telephone the workshop</p><a href={k.tel} className="mt-1 block text-2xl text-[#2f4a3a]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Tue – Sat, 11 am – 5 pm</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span className="opacity-70">Usually {s.span}</span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Classic car restoration · Kolkata"
        title="Classic motorcars, restored the way they left the factory."
        text="A family workshop in Topsia for full restorations, metalwork, mechanical rebuilds, paint and trim, and provenance research. Every stage photographed and recorded."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Enquire about your car</k.Btn><k.Btn href={k.tel} kind="light">Call {info.phone}</k.Btn></>}
      />
      <k.Strip items={[["Since 1988", "A family workshop in Topsia"], ["Assessment first", "Two days with the car and a written report"], ["Billed by the ledger", "Every hour and part, monthly"]]} />
      <k.Section>
        <k.H2 sub="Each car is different, so these are typical timescales, not quotes." more={["All services", to.services]}>What we do</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="A few cars that have left the workshop.">Recent restorations</k.H2>
        <div className="mt-10"><k.Cards items={exhibits.map((e) => ({ title: e.name, text: e.note, photo: e.photo, meta: <span className="opacity-70">{e.hours.toLocaleString("en-IN")} hours</span> }))} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.tall}>
          <k.H2>Every car leaves with its records</k.H2>
          <div className="mt-6 space-y-5">
            {volumes.map(([t, d]) => <div key={t}><h3 className="font-marcellus text-xl">{t}</h3><p className="mt-1 opacity-75">{d}</p></div>)}
          </div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About the workshop" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.cta}>
          <k.H2>Basu &amp; Sons, in Topsia since 1988</k.H2>
          <k.Prose className="mt-5">
            <p>The Basu family opened the workshop in Topsia in 1988 to look after the city&apos;s older motorcars. Today Amitabha Basu, the second generation, runs it as a restoration workshop for classic and vintage cars.</p>
            <p>We take on only a few cars at a time. Each one is researched before it is dismantled, and every hour and part goes into a ledger the owner receives each month. Owners are welcome to visit their car at any stage, by appointment.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>How a restoration is run</k.H2>
        <div className="mt-8"><k.Steps items={services[0].stages} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>The people in the workshop</k.H2>
        <div className="mt-10 max-w-3xl"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services" crumb={[["Services & prices"]]} photo={p.gallery[2]}><p className="mt-4 max-w-xl text-lg text-white/85">Restorations are billed by the hours and parts recorded in the ledger, after a written assessment.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Typical timescales" items={services.map((s) => [s.name, s.line, s.span])} />
          <div>
            <k.H3>How billing works</k.H3>
            <k.Prose className="mt-4"><p>{info.deposit}</p><p>The assessment gives you a range of hours for the whole job, so you know the likely cost before you commit.</p></k.Prose>
          </div>
        </div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">Usually {s.span}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Typical timescale" price={s.span} lines={["Written assessment first", "Billed monthly by the ledger", "Visits by appointment"]} button="Enquire" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.Table head={["", "Details"]} rows={s.placard.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div>
        <div className="mt-12"><k.H3>How we work</k.H3><div className="mt-4"><k.Ticks items={s.practice} cols /></div></div>
        <div className="mt-12"><k.H3>The stages</k.H3><div className="mt-4"><k.Steps items={s.stages} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`hr-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact" crumb={[["Contact"]]} photo={p.gallery[0]} />
      <k.Section><k.ContactCards note="Workshop visits are by appointment, so someone is free to show you around." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[3]} />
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
