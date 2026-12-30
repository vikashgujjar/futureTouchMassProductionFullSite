import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, journal, links, materials, p, services, team, to, type Service } from "./data";

/* Ohm & Co., the website: heritage electricians and lighting makers in Fontainhas, Panaji. Cream, brass and deep
   green, DM Serif Display + Josefin Sans, a quiet studio site. */

const k = realSite({
  to, info, links,
  name: "Ohm & Co.",
  sub: "Electrical craftsmen · Fontainhas, Goa",
  cta: "Start a commission",
  head: "font-dm-serif",
  colors: { ac: "#8a5a1f", acDark: "#6e4718", ink: "#22261f", bg: "#f8f4ec", soft: "#efe7d8", dark: "#1f2b24" },
  radius: "2px",
  button: "2px",
  header: "center",
  top: "Studio visits Tue – Sat, 10 am – 6 pm, by appointment",
  about: "Heritage rewiring, bespoke lighting and lamp restoration from a workshop in Fontainhas, Panaji. Fixtures ship anywhere in India.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "email", label: "Email", type: "email" as const, half: true },
  { name: "service", label: "Commission", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "place", label: "Where is the house or lamp?", type: "text" as const },
  { name: "notes", label: "Tell us about the house, the room or the piece", type: "textarea" as const, rows: 4 },
];
const book = (preset?: string) => (
  <k.Book
    title="Start a commission"
    sub="Write to us with a few lines and, if you can, a photograph. We reply to every letter within a week, and arrange a studio or house visit from there."
    fields={fields(preset)}
    submit="Send"
    success="Thank you. We'll reply within a week."
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: s.no, title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From {s.from}</span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Electricians & lighting makers in Goa"
        title="Wiring and light for old Goan houses."
        text="We rewire Portuguese-era homes without chasing a single wall, make pendants and sconces in our Fontainhas workshop, and bring old lamps back to life."
        photo={p.s.lights}
        photo2={p.tall}
        actions={<><k.Btn href={k.ctaHref}>Start a commission</k.Btn><k.Btn href={to.services} kind="outline">Our work & prices</k.Btn></>}
        note={<><span>Surface-run brass conduit</span><span>Fixtures made by hand</span><span>Ships across India</span></>}
      />
      <k.Section>
        <k.H2 sub="Each commission starts with a visit and a drawing." more={["All services & prices", to.services]}>What we do</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.gallery[4]}>
          <k.H2>Materials we use</k.H2>
          <dl className="mt-6 space-y-5">{materials.map(([h, x]) => <div key={h}><dt className="font-semibold">{h}</dt><dd className="mt-1 opacity-75">{x}</dd></div>)}</dl>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>How a commission works</k.H2>
        <div className="mt-8"><k.Steps items={services[0].steps} /></div>
      </k.Section>
      <k.Section>
        <k.H2 sub="Notes from the workshop and from the houses we work in.">From our journal</k.H2>
        <ul className="mt-8 divide-y divide-[#22261f]/10 border-y border-[#22261f]/10">{journal.map(([tag, t, r]) => <li key={t} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6"><span className="w-32 shrink-0 text-sm opacity-60">{tag}</span><span className="font-dm-serif text-xl">{t}</span><span className="text-sm opacity-60 sm:ml-auto">{r}</span></li>)}</ul>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Ohm & Co." crumb={[["About us"]]} photo={p.hero} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>A workshop on Rua de Ourém</k.H2>
          <k.Prose className="mt-5">
            <p>Anselm D&apos;Souza trained as an electrician and spent years rewiring the old houses of Fontainhas, where chasing laterite walls does real damage. So he started running wiring on the surface, in brass conduit set out like joinery.</p>
            <p>Today a small team works from House 212: one rewiring houses, one turning and spinning fixtures, and the studio open for visits by appointment.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>The team</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>Materials</k.H2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{materials.map(([h, x]) => <div key={h} className="border-t-2 border-[#8a5a1f] pt-4"><p className="font-semibold">{h}</p><p className="mt-1 text-sm opacity-75">{x}</p></div>)}</div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Our work & prices" crumb={[["Services & prices"]]} photo={p.s.panel}><p className="mt-4 max-w-xl text-lg text-white/85">Commissions begin with a 30% deposit once the drawing is approved.</p></k.Banner>
      <k.Section><k.PriceList title="Starting prices" items={services.map((s) => [<a key={s.slug} href={to.service(s.slug)} className="hover:underline">{s.name}</a>, s.line, s.from])} /></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="From" price={s.from} lines={["Drawing approved before work", "30% deposit to begin"]} button="Start a commission" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12"><k.H3>Specification</k.H3><div className="mt-4"><k.Table head={["", ""]} rows={s.specimen.map(([a, b]) => [<b key={a}>{a}</b>, b])} min="min-w-0" /></div></div>
        <div className="mt-12"><k.H3>Good to know</k.H3><div className="mt-4"><k.Ticks items={s.notes} /></div></div>
        <div className="mt-12"><k.H3>How it goes</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`oc-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other work</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.tall} />
      <k.Section><k.ContactCards note="The studio is in the old Latin Quarter of Panaji. Please call or write before visiting so someone is there to show you around." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.lights} />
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
