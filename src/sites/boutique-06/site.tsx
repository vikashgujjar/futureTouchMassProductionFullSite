import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { collection, cutters, faq, info, links, measures, p, services, steps, to, words, type Service } from "./data";

/* Monochrome Men, the website: a made-to-measure menswear tailor on Mereweather Road, Colaba.
   White and charcoal, Bodoni Moda headings, a classic tailor's layout with prices, the four steps and a sample measurement card. */

const k = realSite({
  to, info, links,
  name: "Monochrome Men",
  sub: "Made-to-measure tailoring · Colaba, Mumbai",
  cta: "Book a fitting",
  head: "font-bodoni",
  colors: { ac: "#26262a", acDark: "#000000", ink: "#1b1b1d", bg: "#ffffff", soft: "#f2f1ee", dark: "#1b1b1d" },
  radius: "2px",
  button: "2px",
  header: "dark",
  top: "Suits from ₹48,000 · Fittings at our store, your office or home across Mumbai",
  whatsapp: true,
  about: "A made-to-measure tailor in Colaba: suits, bandhgalas, shirts, wedding wardrobes and alterations, cut from your own paper pattern.",
  where: "4 Mereweather Road, Colaba, behind the Taj. Street parking.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "What would you like made?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "where", label: "Where should we meet?", type: "select" as const, options: ["At the store", "At my office", "At home"], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "notes", label: "Occasion or deadline (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a fitting"
    sub="Your first appointment takes about an hour: measurements, cloth and style. There's no charge until you place an order."
    fields={fields(preset)}
    submit="Request a fitting"
    success="Thank you. We'll call to confirm your appointment."
  />
);
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <><b className="font-semibold">{cap(s.from)}</b><span className="opacity-60"> · {s.weeks}</span></> }));
const people = cutters.map(([name, role, photo]) => ({ name, role, photo }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Made-to-measure tailoring · Colaba, Mumbai"
        title="Suits cut from your own pattern."
        text="Suits, bandhgalas and shirts made to 28 measurements, with two fittings at our store, your office or your home. Ready in three to four weeks."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref} kind="light">Book a fitting</k.Btn><k.Btn href={k.wa} kind="ghost" external>WhatsApp us</k.Btn></>}
      />
      <k.Strip items={[["from ₹48,000", "Two-piece suit"], ["from ₹6,500", "Shirts"], ["3–4 weeks", "From cloth to delivery"], ["400+", "Cloth swatches"]]} />
      <k.Section>
        <k.H2 sub="You'll have a written quote before we cut." more={["Tailoring & prices", to.services]}>What we make</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>How it works</k.H2>
        <div className="mt-8"><k.Steps items={steps} /></div>
      </k.Section>
      <k.Section tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Our tailors</k.H2><div className="mt-8"><k.Team items={people} /></div></div>
          <div><k.H2>From clients</k.H2><div className="mt-8"><k.Reviews items={words} /></div></div>
        </div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About us" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={cutters[0][2]}>
          <k.H2>A tailor&apos;s shop in Colaba</k.H2>
          <k.Prose className="mt-5">
            <p>{cutters[0][0]} is a second-generation tailor. With head cutter {cutters[1][0]}, he runs a small workroom where every suit is drafted on paper, cut by hand and basted for a proper fitting.</p>
            <p>Your pattern stays on file, so your next suit usually needs only one fitting. We also come to offices and homes across Mumbai.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>A sample measurement card</k.H2>
        <p className="mt-3 opacity-75">We take 28 measurements and posture notes. Here are twelve of them, in cm, for one of our clients.</p>
        <div className="mt-8 max-w-3xl"><k.Table head={["Measurement", "cm"]} rows={measures.map(([a, b]) => [a, b])} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Gallery photos={[p.gallery[0], p.gallery[1], p.gallery[3]]} />
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Tailoring & prices" crumb={[["Tailoring & prices"]]} photo={p.gallery[2]}><p className="mt-4 max-w-xl text-lg text-white/85">Starting prices. The final price depends mostly on the cloth you choose.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Made to measure" items={services.map((s) => [s.name, s.weeks, cap(s.from)])} note={info.deposit} />
          <k.PriceList title="Also from our workroom" items={collection.filter(([n]) => !services.some((s) => s.name === n)).map(([n, pr]) => [n, undefined, cap(pr)])} note="One free alteration within 30 days of delivery." />
        </div>
      </k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Tailoring & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{cap(s.from)} · {s.weeks}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Price" price={cap(s.from)} lines={[s.weeks, "Written quote before we cut", "50% advance once cloth is chosen"]} button="Book a fitting" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Details</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.details.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>The process</k.H3><div className="mt-4"><k.Steps items={steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`mm-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Also made here</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note="Sunday fittings are by appointment. We also measure and fit at offices and homes across Mumbai." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[5]} />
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
