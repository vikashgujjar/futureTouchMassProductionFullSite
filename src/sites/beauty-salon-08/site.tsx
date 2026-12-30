import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { artists, clean, extras, faq, info, links, p, plans, reviews, services, to, type Service } from "./data";

/* Nail Society, the website: a nail studio in Koramangala. Warm white and rose, Gloock + Urbanist, round corners. */

const k = realSite({
  to, info, links,
  name: "Nail Society",
  sub: "Nail studio · Koramangala",
  cta: "Book a set",
  head: "font-gloock",
  colors: { ac: "#c23b4e", acDark: "#9e2f40", ink: "#1b1416", bg: "#fffaf6", soft: "#fbefe8", dark: "#1b1416" },
  radius: "14px",
  button: "999px",
  top: "Open 7 days · late till 10 pm on Thursdays · 80 Feet Road, Koramangala",
  whatsapp: true,
  about: "A nail studio on 80 Feet Road for gel manicures, extensions, chrome and hand-painted art. Sealed tools for every guest.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "set", label: "Set", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "artist", label: "Artist", type: "select" as const, options: ["No preference", ...artists.map(([n]) => n)], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, required: true, half: true },
  { name: "time", label: "Preferred time", type: "select" as const, options: ["Morning", "Afternoon", "Evening"], half: true },
  { name: "notes", label: "Design ideas (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => <k.Book title="Book a set" sub="Book here or send your design on WhatsApp. Hand-painted art is held with a ₹500 deposit, deducted from your bill." fields={fields(preset)} submit="Request booking" success="We'll WhatsApp you shortly to confirm your set." />;
const people = artists.map(([n, r, , x]) => ({ name: n, role: r, text: x }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: `Lasts about ${s.weeks} weeks`, title: s.name, text: s.blurb, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.time}</span></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Nail studio in Koramangala, Bengaluru"
        title="Gel nails, extensions and nail art."
        text="Long-lasting gel sets, chrome, French tips and freehand art, with sealed tools for every guest. Open till 10 pm on Thursdays."
        photo={p.hero}
        photo2={p.tall}
        actions={<><k.Btn href={k.ctaHref}>Book a set</k.Btn><k.Btn href={to.services} kind="outline">Prices</k.Btn></>}
        note={<><span>Gel manicure from ₹899</span><span>120 gel shades</span><span>Waterless manicures</span></>}
      />
      <k.Section tone="white">
        <k.H2 sub="All sets include cuticle care and a top coat." more={["All prices", to.services]}>Our sets</k.H2>
        <div className="mt-10"><k.Cards items={cards(services.slice(0, 3))} aspect="aspect-[4/3]" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.about}>
          <k.H2>Clean, every time</k.H2>
          <div className="mt-6"><k.Ticks items={clean.slice(0, 5)} /></div>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="Sets every month at a lower price. Minimum three months.">Nail Club</k.H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((pl) => <div key={pl.n} className="rounded-[14px] border border-[#1b1416]/10 bg-white p-6"><p className="text-xl font-semibold">{pl.n}</p><p className="mt-2"><span className="text-3xl font-bold">{pl.pr}</span> <span className="opacity-60">/ month</span></p><div className="mt-5"><k.Ticks items={pl.f} /></div></div>)}
        </div>
      </k.Section>
      <k.Section tone="soft"><k.H2 center>Reviews</k.H2><div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.s])} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Nail Society" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[3]}>
          <k.H2>A studio for nails, and only nails</k.H2>
          <k.Prose className="mt-5">
            <p>Ira Menon started Nail Society to do one thing properly: nails that last, done with clean tools, by artists who can paint as well as they can file.</p>
            <p>Every manicure is waterless, every metal tool is autoclaved and opened in front of you, and every file is yours to keep.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.H2>Our artists</k.H2><div className="mt-10"><k.Team items={people} /></div></k.Section>
      <k.Section tone="soft"><k.H2>Hygiene</k.H2><div className="mt-8"><k.Ticks cols items={clean} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.nails} />
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Sets" items={services.map((s) => [s.name, `${s.time} · lasts about ${s.weeks} weeks`, s.price])} />
          <k.PriceList title="Extras" items={extras.map(([n, pr]) => [n, undefined, pr])} note="Prices include GST." />
        </div>
      </k.Section>
      <k.Section tone="soft"><k.Cards items={cards(services)} aspect="aspect-[4/3]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.time}</p></k.Banner>
      <k.WithAside aside={<k.Aside price={s.price} lines={[s.time, `Lasts about ${s.weeks} weeks`, `Shapes: ${s.shapes.join(", ")}`]} button="Book this set" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.blurb}</p>
        <div className="mt-12"><k.H3>How it&apos;s done</k.H3><ol className="mt-4 space-y-3">{s.steps.map((x, i) => <li key={x} className="flex gap-4 rounded-[14px] border border-[#1b1416]/10 bg-white p-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#c23b4e] text-sm font-semibold text-white">{i + 1}</span><span className="pt-1">{x}</span></li>)}</ol></div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks items={s.includes} /></div></div>
          <div><k.H3>Aftercare</k.H3><div className="mt-4"><k.Ticks items={s.care} /></div></div>
        </div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ns-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="soft"><k.H2>Other sets</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug).slice(0, 3))} aspect="aspect-[4/3]" /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[2]} />
      <k.Section><k.ContactCards note="Walk-ins often fit on weekdays. Weekends are usually booked out." /></k.Section>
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
