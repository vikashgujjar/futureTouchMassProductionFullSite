import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, plans, punches, rules, services, team, to, type Service } from "./data";

/* Knockout Boxing Club, the website: a long-running boxing gym on Hill Road, Bandra.
   Warm off-white and boxing red with a dark header, Anton + Epilogue, a straightforward club layout. */

const k = realSite({
  to, info, links,
  name: "Knockout Boxing Club",
  sub: "Boxing gym · Bandra West",
  cta: "Book a free class",
  head: "font-anton uppercase tracking-wide",
  colors: { ac: "#c1121f", acDark: "#9b0e19", ink: "#111111", bg: "#f6f3ee", soft: "#efe7dd", dark: "#151313" },
  radius: "4px",
  button: "4px",
  header: "dark",
  top: "Your first class is free · Gloves and wraps provided · Closed Sundays",
  whatsapp: true,
  about: "A boxing gym on Hill Road, Bandra, coaching beginners, fitness boxers, women and amateur fighters since 1994.",
  where: "Behind St. Andrew's Church, Hill Road. Showers and lockers; bring a padlock.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "class", label: "Class", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Preferred day", type: "date" as const, half: true },
  { name: "exp", label: "Boxing experience", type: "select" as const, options: ["None", "Some", "I've competed"] },
];
const book = (preset?: string) => (
  <k.Book
    title="Book your free class"
    sub="Your first class is free. Gloves and wraps are provided; just bring gym clothes, trainers and water."
    fields={fields(preset)}
    submit="Book my free class"
    success="Done. We'll confirm on WhatsApp. See you in the gym."
    side={<div className="mt-6 rounded-[4px] bg-white p-5"><p className="font-semibold">Call the gym</p><a href={k.tel} className="mt-1 block text-2xl font-bold text-[#c1121f]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Mon – Sat, 6 am – 9:30 pm</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n.replace(/"[^"]*" /, ""), role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.contact}</span></span> }));
const planList = <k.PriceList items={plans.map((x) => [x.n, x.f.join(" · "), `${x.pr} ${x.per === "one session" ? "" : "/ month"}`.trim()])} note="Memberships can be frozen for up to 30 days a year for travel or injury." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Boxing gym · Bandra West, Mumbai"
        title="Learn to box properly, at any age or level."
        text="Beginners' courses, fitness boxing, women-only classes, 1:1 pad work and an amateur squad. Coached on Hill Road since 1994. Your first class is free."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a free class</k.Btn><k.Btn href={k.wa} kind="light" external>WhatsApp us</k.Btn></>}
      />
      <k.Strip items={[["Monthly ₹4,500", "Unlimited classes and open gym"], ["Boxing 101 ₹6,000", "6 weeks, total beginners"], ["Day pass ₹500", "Any class or open gym"]]} />
      <k.Section>
        <k.H2 sub="Nobody gets hit unless they choose to spar." more={["Classes & prices", to.services]}>Classes</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.gallery[3]}>
          <k.H2>New to boxing?</k.H2>
          <k.Prose className="mt-4"><p>Start with Boxing 101: twelve classes over six weeks, from how to stand to clean combinations on the pads. Then move on to Fight Fit, the women&apos;s programme or, one day, the squad.</p></k.Prose>
          <div className="mt-6"><k.Ticks items={["Gloves and wraps provided at first", "Kids from 10 on Saturday mornings", "Showers and lockers", "Day pass for ₹500"]} /></div>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Membership</k.H2><div className="mt-6">{planList}</div></div>
          <div><k.H2>Gym rules</k.H2><div className="mt-6"><k.Ticks items={rules} /></div></div>
        </div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About the club" crumb={[["About us"]]} photo={p.gallery[4]} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>Coaching on Hill Road since 1994</k.H2>
          <k.Prose className="mt-5">
            <p>Joseph D&apos;Souza started coaching boxing in Bandra in 1994, in a room with two bags and a borrowed ring. The club has grown, but the idea hasn&apos;t changed: teach the basics properly, keep sparring safe, and make everyone welcome.</p>
            <p>Today Coach Rahul runs the squad and adult classes, and Coach Fatima leads the women&apos;s programme. Members range from teenagers to people in their sixties.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="How coaches call combinations on the pads.">Punch numbers</k.H2>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">{punches.map(([n, x]) => <li key={n} className="rounded-[4px] border border-[#111]/10 bg-[#f6f3ee] p-4 text-center"><span className="block font-anton text-3xl text-[#c1121f]">{n}</span><span className="text-sm">{x}</span></li>)}</ul>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Coaches</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Classes & prices" crumb={[["Classes & prices"]]} photo={p.s.boxing}><p className="mt-4 max-w-xl text-lg text-white/85">Your first class is free. Day passes, monthly memberships and courses below.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Classes & courses" items={services.map((s) => [s.name, s.contact, s.price])} />
          <div><k.H3>Membership</k.H3><div className="mt-4">{planList}</div></div>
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
      <k.Banner title={s.name} crumb={[["Classes & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.contact}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Price" price={s.price} lines={[s.contact, "First class free", "Gloves and wraps provided"]} button="Book a class" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>How it&apos;s structured</k.H3><div className="mt-4"><k.Table head={["", "What you work on"]} rows={s.rounds.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>What you&apos;ll learn</k.H3><div className="mt-4"><k.Ticks items={s.learn} cols /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ko-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other classes</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards note="Open gym runs 10 am – 5 pm, Monday to Saturday. We're closed on Sundays." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.boxing} />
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
