import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { concerns, faq, info, links, p, reviews, rooms, services, team, to, type Service } from "./data";

/* Lumière Skin & Spa, the website: a dermatologist-led skin clinic in Aundh. White and clinical teal,
   Instrument Serif + Inter Tight. */

const k = realSite({
  to, info, links,
  name: "Lumière",
  sub: "Skin clinic & spa · Aundh, Pune",
  cta: "Book a skin analysis",
  head: "font-instrument-serif",
  colors: { ac: "#1f6f78", acDark: "#17565d", ink: "#101d26", bg: "#ffffff", soft: "#eef4f4", dark: "#101d26" },
  radius: "10px",
  top: "Mon – Sat, 10 am – 8 pm · 4th floor, ITI Road, Aundh",
  about: "A dermatologist-led skin clinic and spa in Aundh. Every treatment plan is written and reviewed by our doctors.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "interest", label: "Interested in", type: "select" as const, options: ["Skin analysis (₹500)", ...services.map((s) => s.name)], defaultValue: preset ?? "Skin analysis (₹500)", half: true },
  { name: "concern", label: "Main concern", type: "select" as const, options: [...concerns, "Other"], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, required: true, half: true },
  { name: "time", label: "Preferred time", type: "select" as const, options: ["Morning", "Afternoon", "Evening"], half: true },
  { name: "notes", label: "Medication, pregnancy or anything else we should know (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => <k.Book title="Book an appointment" sub="Every first visit starts with a skin scan and a consultation with our dermatologist. ₹500, adjusted against your first treatment." fields={fields(preset)} submit="Request appointment" success="Our front desk will call you to confirm a time." />;
const people = team.map((t) => ({ name: t.n, role: t.r, text: t.c }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: `Downtime: ${s.downtime}`, title: s.name, text: s.desc, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.time}</span></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        tone="soft"
        kicker="Dermatologist-led skin clinic in Aundh, Pune"
        title="Clear plans for healthier skin."
        text="Facials, medical peels, RF microneedling and massage, planned by a dermatologist after a proper skin scan. Honest timelines, no upselling."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a skin analysis</k.Btn><k.Btn href={to.services} kind="outline">Treatments & prices</k.Btn></>}
        note={<><span>Skin analysis ₹500</span><span>Written treatment plans</span><span>Protocols for Indian skin</span></>}
      />
      <k.Section>
        <k.H2 sub="Every treatment is chosen after your skin analysis." more={["All treatments", to.services]}>Treatments</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} cols={4} aspect="aspect-[4/3]" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Your first visit</k.H2>
        <div className="mt-10"><k.Steps items={[["Skin scan", "Imaging and a look at your skin under magnification."], ["Consultation", "Our dermatologist talks through what the scan shows."], ["Written plan", "Treatments, sessions, timelines and prices on paper."], ["Treatment", "Start the same day, or book when it suits you."]]} /></div>
      </k.Section>
      <k.Section>
        <k.H2 sub="Treatments are performed by certified therapists under a doctor's plan.">Our doctors and therapists</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      <k.Section tone="soft"><k.H2 center>What patients say</k.H2><div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.s])} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Lumière" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>A clinic first, a spa second</k.H2>
          <k.Prose className="mt-5">
            <p>Lumière was founded by Dr. Neha Deshpande, a dermatologist with 14 years in practice. Every treatment here follows a plan written and reviewed by our doctors, with settings chosen for Indian skin.</p>
            <p>You get a written plan with the number of sessions, the downtime and the price before anything starts, and you can take it home to think about.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>The clinic</k.H2>
        <div className="mt-8"><k.Table head={["Room", "Used for"]} rows={rooms.map((r) => [r.name, r.note])} min="min-w-[360px]" /></div>
      </k.Section>
      <k.Section><k.H2>Our team</k.H2><div className="mt-10"><k.Team items={people} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Treatments & prices" crumb={[["Services & prices"]]} photo={p.s.skin}><p className="mt-4 max-w-xl text-lg text-white/85">Courses of 3 or 6 sessions cost less per session. Ask at your consultation.</p></k.Banner>
      <k.Section>
        <k.Table head={["Treatment", "Time", "Downtime", "Sessions", "Price"]} min="min-w-[720px]" rows={services.map((s) => [s.name, s.time, s.downtime, s.sessions, s.price])} />
        <p className="mt-3 text-sm opacity-60">Skin analysis and dermatologist consultation: ₹500, adjusted against your first treatment.</p>
      </k.Section>
      <k.Section tone="soft"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.time} · Downtime: {s.downtime}</p></k.Banner>
      <k.WithAside aside={<k.Aside price={s.price} lines={[s.time, `Downtime: ${s.downtime}`, `Sessions: ${s.sessions}`, `Results: ${s.visible.toLowerCase()}`]} button="Book a consultation" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>How it works</k.H3><k.Prose className="mt-3"><p>{s.how}</p></k.Prose></div>
        <div className="mt-12"><k.H3>What to expect</k.H3><div className="mt-4"><k.Table head={["When", "What you'll notice"]} rows={s.timeline.map(([a, b]) => [a, b])} min="min-w-[400px]" /></div></div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-[10px] bg-[#eef4f4] p-5"><p className="font-semibold">Good for</p><ul className="mt-2 list-disc space-y-1 pl-5 opacity-80">{s.good.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="rounded-[10px] bg-[#fbf1ee] p-5"><p className="font-semibold">Not suitable with</p><ul className="mt-2 list-disc space-y-1 pl-5 opacity-80">{s.notFor.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
        <div className="mt-12"><k.H3>Aftercare</k.H3><div className="mt-4"><k.Ticks items={s.after} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`lu-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="soft"><k.H2>Other treatments</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug))} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.cta} />
      <k.Section><k.ContactCards note="Lift access to the 4th floor. Please arrive 10 minutes early for your first visit." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.spa} />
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
