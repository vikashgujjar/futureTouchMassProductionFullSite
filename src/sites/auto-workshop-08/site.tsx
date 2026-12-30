import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { builds, chips, faq, info, links, p, reviews, services, team, to, type Service } from "./data";

/* Kolor Kustoms, the website: a custom paint and wrap shop in Mayapuri, New Delhi.
   Warm white and magenta, Gloock + Figtree, a portfolio-led body-shop layout with real colour swatches. */

const k = realSite({
  to, info, links,
  name: "Kolor Kustoms",
  sub: "Custom paint & wraps · New Delhi",
  cta: "Get a quote",
  head: "font-gloock",
  colors: { ac: "#c2185b", acDark: "#9c1249", ink: "#16141a", bg: "#faf9f7", soft: "#f3ecef", dark: "#17141a" },
  radius: "10px",
  button: "999px",
  header: "bar",
  top: "Send photos for a mock-up and fixed quote within 48 hours",
  whatsapp: true,
  about: "A custom paint and wrap shop in Mayapuri, New Delhi: resprays, candy and colour-shift, vinyl wraps, graphics and colour-matched repairs, sprayed in a downdraft booth.",
  where: "Mayapuri Industrial Area Phase II, near Mayapuri metro station.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "car", label: "Car or bike, make & model", type: "text" as const, half: true },
  { name: "service", label: "What are you thinking of?", type: "select" as const, options: [...services.map((s) => s.name), "Not sure yet"], defaultValue: preset ?? services[0].name, half: true },
  { name: "colour", label: "Colour idea", type: "text" as const, half: true },
  { name: "budget", label: "Budget (optional)", type: "text" as const, half: true },
  { name: "notes", label: "Tell us more", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Get a quote"
    sub="Tell us the car and your colour idea. We'll reply with a digital mock-up and a fixed quote within 48 hours. Photos on WhatsApp help."
    fields={fields(preset)}
    submit="Request a quote"
    success="Thanks. We'll send a mock-up and quote within 48 hours."
    side={<div className="mt-6 rounded-[10px] bg-white p-5"><p className="font-semibold">Send photos on WhatsApp</p><a href={k.wa} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xl font-bold text-[#c2185b]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Mon – Sat, 10 am – 7 pm</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From <b className="font-semibold">{s.from}</b> <span className="opacity-60">· {s.days}</span></span> }));
const swatches = (
  <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
    {chips.map((c) => (
      <li key={c.code} className="overflow-hidden rounded-[10px] border border-[#16141a]/10 bg-white">
        <span aria-hidden className="block h-20" style={{ background: c.c }} />
        <span className="block px-3 py-2 text-sm"><b className="font-semibold">{c.n}</b> <span className="opacity-60">{c.code}</span></span>
      </li>
    ))}
  </ul>
);

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Custom paint & wraps · Mayapuri, New Delhi"
        title="Resprays, wraps and custom colours, done in a proper booth."
        text="Full resprays, candy and colour-shift finishes, vinyl wraps, graphics and invisible repairs. See your colour on a sprayed test panel before the car goes into the booth."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Get a quote</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp photos</k.Btn></>}
        note={<><span>Mock-up & quote in 48 hours</span><span>Test panel before painting</span><span>Cars and bikes</span></>}
      />
      <k.Section>
        <k.H2 sub="Starting prices for a hatchback. Larger cars and bikes are quoted from photos." more={["All services & prices", to.services]}>What we do</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="A few of our in-house colours. Over 2,400 factory and custom codes are mixed on the scale.">Popular colours</k.H2>
        <div className="mt-8">{swatches}</div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Recent work</k.H2>
        <div className="mt-8"><k.Cards items={builds.map((b) => ({ title: b.t, text: b.s, photo: b.photo }))} cols={4} aspect="aspect-[4/5]" /></div>
      </k.Section>
      <k.Section>
        <k.H2 center>What customers say</k.H2>
        <div className="mt-10"><k.Reviews items={reviews.map(([q, n]) => [q, n])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Kolor Kustoms" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>A paint shop that loves colour</k.H2>
          <k.Prose className="mt-5">
            <p>Kabir Malhotra started Kolor Kustoms as a painter who wanted to do more than factory silver. The shop now has a downdraft booth, a mixing room run by Simran Kaur, and a wrap bay, all under one roof in Mayapuri.</p>
            <p>Every job starts with a mock-up and a fixed quote. Before the car goes into the booth, we spray a test panel and show it to you in daylight, so there are no surprises.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>How a respray works</k.H2>
        <div className="mt-8"><k.Steps items={services[0].steps} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our team</k.H2>
        <div className="mt-10 max-w-3xl"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">Starting prices for a hatchback. You get a fixed quote with your mock-up.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Services" items={services.map((s) => [s.name, s.days, `from ${s.from}`])} />
          <k.PriceList title="Respray by finish" items={services[0].spec.map(([a, b]) => [a, undefined, b])} note={`Payment: ${info.deposit}`} />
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
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">From {s.from} · {s.days}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from} lines={[s.days, "Mock-up & fixed quote first", "Test panel before painting"]} button="Get a quote" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.Table head={["", "Details"]} rows={s.spec.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div>
        <div className="mt-12"><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks items={s.includes} cols /></div></div>
        <div className="mt-12"><k.H3>How we do it</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`kk-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.cta} />
      <k.Section><k.ContactCards note="Colour consultations are by appointment, so the mixing room is free to show you samples." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[0]} />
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
