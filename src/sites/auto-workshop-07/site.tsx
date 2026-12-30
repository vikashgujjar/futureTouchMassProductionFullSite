import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { branches, faq, info, links, offers, p, services, sidewall, team, to, type Service } from "./data";

/* Highway Tyres, the website: a tyre and alignment chain with six branches from Chennai to Madurai.
   Light grey and royal blue with a dark header, Barlow Condensed + DM Sans, a retail-chain layout. */

const k = realSite({
  to, info, links,
  name: "Highway Tyres",
  sub: "Tyres & alignment · Tamil Nadu",
  cta: "Reserve tyres",
  head: "font-barlow-condensed font-bold uppercase",
  colors: { ac: "#1450a3", acDark: "#0f3d7d", ink: "#12161c", bg: "#f4f5f7", soft: "#e6ebf3", dark: "#10151d" },
  radius: "6px",
  button: "4px",
  header: "dark",
  top: "6 branches from Chennai to Madurai · Open 7 am – 10 pm, 365 days · Toll-free 1800 419 9900",
  about: "Tyres, 3D alignment, balancing and wheel repair at six branches along the Chennai–Madurai highway. Open every day of the year.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "branch", label: "Branch", type: "select" as const, options: branches.map((b) => b.n), half: true },
  { name: "service", label: "Service", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "size", label: "Tyre size or car model", type: "text" as const, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "notes", label: "Anything else? (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Reserve tyres or a bay"
    sub="We'll hold your tyres and a bay for 48 hours, no payment needed. The branch calls to confirm price and time."
    fields={fields(preset)}
    submit="Reserve"
    success="Reserved. The branch will call you to confirm."
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">Toll-free helpline, 24 hours</p><a href={k.tel} className="mt-1 block text-2xl font-bold text-[#1450a3]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Flat tyre on the highway? Call us.</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.time}</span></span> }));
const branchTable = <k.Table head={["Branch", "Location", "Phone"]} rows={branches.map((b) => [<b key="n" className="font-semibold">{b.n}</b>, b.a, <a key="p" href={`tel:${b.ph.replace(/\s/g, "")}`} className="underline underline-offset-4">{b.ph}</a>])} min="min-w-[560px]" />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Tyres · Alignment · Balancing"
        title="New tyres fitted in about 40 minutes."
        text="40+ tyre brands in stock, free fitting on a set of four, and 3D wheel alignment from ₹699. Open 7 am to 10 pm, every day of the year."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Reserve tyres</k.Btn><k.Btn href={k.tel} kind="light">Call {info.phone}</k.Btn></>}
      />
      <k.Strip items={[["Free fitting on 4 tyres", "Valves, balancing & nitrogen included"], ["3D alignment ₹699", "With a before-and-after printout"], ["Open 365 days", "7 am – 10 pm at every branch"]]} />
      <k.Section>
        <k.H2 sub="Prices are the same at every branch." more={["All services & prices", to.services]}>Services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Current offers</k.H2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {offers.map(([t, d, c]) => (
            <div key={t} className="rounded-[6px] border-l-4 border-[#1450a3] bg-white p-6">
              <h3 className="font-barlow-condensed text-2xl font-bold uppercase">{t}</h3>
              <p className="mt-2 opacity-80">{d}</p>
              <p className="mt-3 text-sm"><span className="opacity-60">Code:</span> <b className="font-semibold">{c}</b></p>
            </div>
          ))}
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="Six branches along the Chennai–Madurai highway, all open 7 am – 10 pm.">Find a branch</k.H2>
        <div className="mt-8">{branchTable}</div>
      </k.Section>
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>How to read your tyre size</k.H2>
          <p className="mt-3 text-lg opacity-80">Example: <b className="font-semibold">205/55 R16 91V</b></p>
          <dl className="mt-6 space-y-3">{sidewall.map((x) => <div key={x.code} className="grid grid-cols-[4.5rem_1fr] gap-3"><dt className="font-barlow-condensed text-2xl font-bold text-[#1450a3]">{x.code}</dt><dd><b className="font-semibold">{x.label}.</b> <span className="opacity-75">{x.meaning}</span></dd></div>)}</dl>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Highway Tyres" crumb={[["About us"]]} photo={p.gallery[0]} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>Forty years in tyres</k.H2>
          <k.Prose className="mt-5">
            <p>S. Ramasamy started in a small tyre shop on GST Road and has spent forty years in the trade. Highway Tyres grew from that first shop into six branches along the road to Madurai, so drivers can get help wherever they are on the route.</p>
            <p>Every branch keeps a wide range of sizes in stock, uses the same 3D alignment equipment and charges the same prices. We give honest repair-or-replace advice, and we never repair a tyre that isn&apos;t safe.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["6", "Branches"], ["40+", "Tyre brands in stock"], ["365 days", "Open every day"], ["24 hours", "Toll-free helpline"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our founder</k.H2>
        <div className="mt-10 max-w-sm"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.tyres}><p className="mt-4 max-w-xl text-lg text-white/85">The same prices at all six branches. Tyre prices depend on size and brand; ask the branch or reserve online.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Services" items={services.map((s) => [s.name, s.time, s.price])} />
          <k.PriceList title="Other charges" items={[["Fitting tyres bought elsewhere", "Includes balancing and valves", "₹250 per tyre"], ["Alignment + balancing", "With any tyre purchase", "₹999"], ["Nitrogen top-up", "On tyres fitted by us", "Free"], ["Special-order sizes", "Advance, adjusted at fitting", "20%"]]} />
        </div>
      </k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.time}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Price" price={s.price} lines={[s.time, "Same price at all 6 branches", "Open 7 am – 10 pm, 365 days"]} button="Reserve a bay" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.Table head={["", "Details"]} rows={s.specs.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div>
        <div className="mt-12"><k.H3>What we check</k.H3><div className="mt-4"><k.Ticks items={s.checks} cols /></div></div>
        <div className="mt-12"><k.H3>How it works</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ht-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.ContactCards note="The toll-free helpline is answered 24 hours. Branches are open 7 am – 10 pm." />
        <div className="mt-12"><k.H3>Branches</k.H3><div className="mt-4">{branchTable}</div></div>
      </k.Section>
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
