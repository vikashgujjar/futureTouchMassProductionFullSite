import { getPhotos } from "@/lib/images";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, reviews, services, spots, team, to, type Service } from "./data";

/* Halo Hair Lab, the website: a colour specialist salon in Jubilee Hills. White, warm grey and copper,
   DM Serif Display + Red Hat Display. */

const k = realSite({
  to, info, links,
  name: "Halo Hair Lab",
  sub: "Colour specialists · Jubilee Hills",
  cta: "Book a consultation",
  head: "font-dm-serif",
  colors: { ac: "#a4502a", acDark: "#82401f", ink: "#1c1714", bg: "#ffffff", soft: "#f4efe8", dark: "#1c1714" },
  radius: "8px",
  top: "Tue – Sun, 10 am – 8 pm · Road No. 36, Jubilee Hills",
  about: "A colour-specialist salon in Jubilee Hills: copper, blonde, glosses and colour corrections, with every formula logged to your file.",
});

const portraits = [p.team[0], getPhotos("beauty-salon-05").team[1], p.team[2]];
const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Service", type: "select" as const, options: ["Free consultation", ...services.map((s) => s.name)], defaultValue: preset ?? "Free consultation", half: true },
  { name: "history", label: "Hair history", type: "select" as const, options: ["Natural, never coloured", "Salon colour", "Box dye", "Henna", "Lightened / bleached"], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, required: true, half: true },
  { name: "colourist", label: "Colourist", type: "select" as const, options: ["No preference", ...team.map((t) => t.n)], half: true },
  { name: "notes", label: "The colour you'd like (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => <k.Book title="Book a consultation" sub="Consultations are free for new guests. Colour corrections need a 45-minute paid consultation (₹1,500), adjusted against the service." fields={fields(preset)} submit="Request appointment" success="We'll call you to confirm your consultation and strand test." />;
const people = team.map((t, i) => ({ name: t.n, role: t.r, text: `${t.y} colouring`, photo: portraits[i] }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: `Lasts ${s.lasts}`, title: s.name, text: s.d, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.pr}</b> <span className="opacity-60">· {s.time}</span></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Hair colour specialists in Jubilee Hills, Hyderabad"
        title="Hair colour, done carefully."
        text="Copper, lived-in blonde, glosses and colour corrections. Every colour starts with a free consultation and a strand test, and every formula is saved to your file."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a free consultation</k.Btn><k.Btn href={to.services} kind="outline">Prices</k.Btn></>}
        note={<><span>Free consultations</span><span>Bond builder in every bowl</span><span>7-day colour check</span></>}
      />
      <k.Section>
        <k.H2 sub="Prices include GST and a blow-dry." more={["All services", to.services]}>Colour services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services.slice(0, 3))} aspect="aspect-[4/3]" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.about}>
          <k.H2>How we work</k.H2>
          <div className="mt-6 space-y-4">{spots.map((s) => <div key={s.n}><p className="font-semibold">{s.t}</p><p className="opacity-70">{s.d}</p></div>)}</div>
        </k.Split>
      </k.Section>
      <k.Section><k.H2>Our colourists</k.H2><div className="mt-10"><k.Team items={people} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>What clients say</k.H2><div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.s])} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Halo" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>A salon that only does colour</k.H2>
          <k.Prose className="mt-5">
            <p>Nikita Varma opened Halo Hair Lab to do one thing well: hair colour. We read colour under daylight lamps, weigh every bowl and keep your formula on file, so your next visit starts where the last one ended.</p>
            <p>We would rather tell you a change will take two sessions than damage your hair in one. If your colour fades early, come back within 7 days and we&apos;ll look at it free of charge.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="soft"><k.H2>Our colourists</k.H2><div className="mt-10"><k.Team items={people} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.color} />
      <k.Section>
        <k.Table head={["Service", "Time", "Lasts", "Price"]} min="min-w-[620px]" rows={services.map((s) => [s.name, s.time, s.lasts, s.pr])} />
        <p className="mt-3 text-sm opacity-60">Colour needs a free strand test 48 hours before. Corrections and appointments over three hours are held with a ₹2,000 deposit.</p>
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
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.pr} · {s.time}</p></k.Banner>
      <k.WithAside aside={<k.Aside price={s.pr} lines={[s.time, `Lasts ${s.lasts}`]} button="Book a consultation" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.d}</p>
        <div className="mt-12"><k.H3>How the appointment goes</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>A typical formula</k.H3><div className="mt-4"><k.Table head={["Step", "Product"]} rows={s.formula.map(([a, b]) => [a, b])} min="min-w-[380px]" /></div><p className="mt-2 text-sm opacity-60">Your own formula is decided after your strand test.</p></div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div><k.H3>Aftercare</k.H3><div className="mt-4"><k.Ticks items={s.care} /></div></div>
          <div><k.H3>Upkeep</k.H3><dl className="mt-4 space-y-2">{s.upkeep.map(([a, b]) => <div key={a} className="flex gap-3"><dt className="w-24 shrink-0 font-semibold">{a}</dt><dd className="opacity-75">{b}</dd></div>)}</dl></div>
        </div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`hl-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="soft"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug).slice(0, 3))} aspect="aspect-[4/3]" /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.cta} />
      <k.Section><k.ContactCards note="Mondays are open by appointment only." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[4]} />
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
