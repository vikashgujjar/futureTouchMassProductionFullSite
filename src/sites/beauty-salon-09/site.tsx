import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { elements, faq, info, links, p, retreats, reviews, services, team, to, wings, type Service } from "./data";

/* Ojas Ayurvedic Spa, the website: a traditional Ayurveda house in Fort Kochi. Parchment, olive and dark wood, Prata
   + Plus Jakarta Sans, centred logo. */

const k = realSite({
  to, info, links,
  name: "Ojas",
  sub: "Ayurvedic spa & retreats · Fort Kochi",
  cta: "Book a consultation",
  head: "font-prata",
  colors: { ac: "#5d6b2f", acDark: "#46521f", ink: "#2b1d12", bg: "#fbf6ec", soft: "#f1e8d4", dark: "#2b1d12" },
  radius: "6px",
  header: "center",
  top: "Open every day, 7 am – 8 pm · Princess Street, Fort Kochi",
  about: "Classical Ayurvedic therapies and residential Panchakarma in a restored family house in Fort Kochi, overseen by our resident vaidya.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "therapy", label: "Therapy or retreat", type: "select" as const, options: ["Consultation (₹800)", ...services.map((s) => s.name), ...retreats.map((r) => `${r.n} retreat (${r.d})`)], defaultValue: preset ?? "Consultation (₹800)", half: true },
  { name: "date", label: "Preferred date", type: "date" as const, required: true, half: true },
  { name: "guests", label: "Guests", type: "select" as const, options: ["1", "2 (couple)"], half: true },
  { name: "type", label: "Consultation", type: "select" as const, options: ["In person", "Video call"], half: true },
  { name: "notes", label: "Health conditions or medicines (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => <k.Book title="Book a consultation" sub="Every new guest starts with a 30-minute consultation with Dr. Menon. ₹800, adjusted against your first therapy." fields={fields(preset)} submit="Request booking" success="We'll call you to confirm your consultation." />;
const people = team.map((t) => ({ name: t.n, role: t.r, text: t.d }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: s.course, title: s.name, text: s.d, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.pr}</b> <span className="opacity-60">· {s.t}</span></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Ayurvedic spa in Fort Kochi, Kerala"
        title="Traditional Ayurvedic therapies and retreats."
        text="Abhyanga, shirodhara and residential Panchakarma, planned by our resident vaidya after a pulse consultation. Oils cooked in our own kitchen."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a consultation</k.Btn><k.Btn href={to.services} kind="ghost">Therapies & prices</k.Btn></>}
      />
      <k.Strip items={[["Open every day", "7 am – 8 pm"], ["Consultation ₹800", "Adjusted against your first therapy"], ["Retreats from 3 nights", "Rooms, meals and therapies included"]]} />
      <k.Section>
        <k.H2 sub="Women are treated by women therapists, men by men." more={["All therapies", to.services]}>Therapies</k.H2>
        <div className="mt-10"><k.Cards items={cards(services.slice(0, 4))} cols={4} aspect="aspect-[4/3]" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Stay in the house, with all meals, therapies and medicines included.">Residential retreats</k.H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {retreats.map((r) => <div key={r.n} className="rounded-[6px] border border-[#2b1d12]/10 bg-white p-6"><p className="text-sm font-semibold text-[#5d6b2f]">{r.d}</p><p className="font-prata mt-1 text-2xl">{r.n}</p><p className="mt-3 text-2xl font-bold">{r.pr}</p><div className="mt-5"><k.Ticks items={r.inc} /></div></div>)}
        </div>
      </k.Section>
      <k.Section>
        <k.H2>How we work</k.H2>
        <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{elements.map((e) => <div key={e.n} className="border-t-2 border-[#5d6b2f] pt-4"><p className="text-lg font-semibold">{e.t}</p><p className="mt-1 opacity-70">{e.d}</p></div>)}</div>
      </k.Section>
      <k.Section tone="soft"><k.H2 center>What our guests say</k.H2><div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.s])} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Ojas" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>An Ayurveda house in Fort Kochi</k.H2>
          <k.Prose className="mt-5">
            <p>Ojas is a restored family house on Princess Street, with four wings around a courtyard. Our resident vaidya, Dr. Lakshmi Menon, sees every new guest before any therapy is given.</p>
            <p>Our classical oils are cooked in the house kitchen in small weekly batches, and most of our herbs come from one family farm near Thrissur.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="soft"><k.H2>The house</k.H2><div className="mt-8"><k.Table head={["Wing", "Room", "Used for"]} rows={wings.map((w) => [w.n, w.t, w.d])} /></div></k.Section>
      <k.Section><k.H2>Our team</k.H2><div className="mt-10"><k.Team items={people} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Therapies & prices" crumb={[["Services & prices"]]} photo={p.s.spa} />
      <k.Section>
        <k.Table head={["Therapy", "Time", "Course", "Price"]} min="min-w-[600px]" rows={services.map((s) => [s.name, s.t, s.course, s.pr])} />
        <p className="mt-3 text-sm opacity-60">A consultation (₹800) is needed before your first therapy. Prices include GST.</p>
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
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.pr} · {s.t}</p></k.Banner>
      <k.WithAside aside={<k.Aside price={s.pr} lines={[s.t, s.course]} button="Book a consultation" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.d}</p>
        <p className="mt-4 opacity-75"><b className="font-semibold">Oil used:</b> {s.oil}</p>
        <div className="mt-12"><k.H3>The therapy, step by step</k.H3><div className="mt-4"><k.Table head={["Step", "What happens"]} rows={s.steps.map(([a, b]) => [a, b])} min="min-w-[420px]" /></div></div>
        <div className="mt-12"><k.H3>Herbs and ingredients</k.H3><p className="mt-3 opacity-80">{s.herbs.join(", ")}.</p></div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div><k.H3>Before</k.H3><div className="mt-4"><k.Ticks items={s.before} /></div></div>
          <div><k.H3>After</k.H3><div className="mt-4"><k.Ticks items={s.after} /></div></div>
        </div>
        <p className="mt-8 rounded-[6px] bg-[#f1e8d4] p-4"><b className="font-semibold">Please note:</b> {s.avoid}</p>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`oj-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="soft"><k.H2>Other therapies</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug).slice(0, 3))} aspect="aspect-[4/3]" /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.cta} />
      <k.Section><k.ContactCards note="Paid parking near the beach, three minutes' walk. Taxis and autos can drop you at the gate." /></k.Section>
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
