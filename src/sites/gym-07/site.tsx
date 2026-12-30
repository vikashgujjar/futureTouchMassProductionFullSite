import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { board, faq, info, links, p, plans, services, team, times, to, type Service } from "./data";

/* Ascend Box, the website: a coached functional-fitness box on 80 Feet Road, Koramangala.
   Off-white and green with a dark header, Teko + Hanken Grotesk, a community-gym layout with times and prices. */

const k = realSite({
  to, info, links,
  name: "Ascend Box",
  sub: "Functional fitness · Koramangala",
  cta: "Book a free class",
  head: "font-teko font-semibold uppercase tracking-wide",
  colors: { ac: "#15803d", acDark: "#106430", ink: "#1f2328", bg: "#f5f5f2", soft: "#e7efe8", dark: "#161b18" },
  radius: "6px",
  button: "4px",
  header: "dark",
  top: "First class free · Every workout scales to your level · 80 Feet Road, Koramangala",
  about: "A coached functional-fitness gym in Koramangala: group classes, an 8-session On-ramp, Olympic lifting, Engine and teens.",
  where: "80 Feet Road, 4th Block. Chalk, belts and all equipment provided.",
});

const t12 = (s: string) => s.replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h, m) => `${+h % 12 || 12}${m === "00" ? "" : `:${m}`} ${+h < 12 ? "am" : "pm"}`).replace(/ · /g, ", ");
const fields = (preset?: string) => [
  ...contactFields,
  { name: "class", label: "Class", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[1].name, half: true },
  { name: "date", label: "Preferred day", type: "date" as const, half: true },
  { name: "notes", label: "Training background or injuries (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a free class"
    sub="A coach takes you through a short, scaled workout and shows you around. Bring water, a towel and flat trainers."
    fields={fields(preset)}
    submit="Book free class"
    success="Thanks. A coach will call to fix your free class."
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">Call the box</p><a href={k.tel} className="mt-1 block text-2xl font-bold text-[#15803d]">{info.phone}</a><p className="mt-1 text-sm opacity-70">No long-term contracts; 30 days&apos; notice</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span className="opacity-70">{s.tag}</span> }));
const timeTable = <k.Table head={["Day", "Class times"]} rows={times.map(([d, t]) => [<b key="d" className="font-semibold">{d}</b>, t12(t)])} min="min-w-[360px]" />;
const priceList = <k.PriceList items={[...plans.map((x) => [x.n, x.f.join(" · "), `${x.pr} ${x.per}`] as [string, string, string]), ["On-ramp", "8 coached sessions to start; first month ₹1,000 less after", "₹6,000"], ["Teens", "Two classes a week", "₹3,500 a month"], ["Olympic lifting block", "For 3× week members; included in Unlimited", "₹2,500"]]} note="Pause up to 30 days a year with a week's notice." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Functional fitness · Koramangala, Bengaluru"
        title="Coached group workouts that scale to you."
        text="Strength, Olympic lifting and conditioning in classes of up to 16, with a coach setting your weights and scaling every movement. New members start with the 8-session On-ramp."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a free class</k.Btn><k.Btn href={to.service("on-ramp")} kind="outline">About the On-ramp</k.Btn></>}
        note={<><span>3× week ₹5,500 a month</span><span>Unlimited ₹7,500 a month</span><span>Drop-in ₹800</span></>}
      />
      <k.Section>
        <k.H2 sub="Every workout scales: lighter weights, fewer reps, simpler movements." more={["Classes & prices", to.services]}>Classes</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Class times</k.H2><div className="mt-6">{timeTable}</div><p className="mt-4 text-sm opacity-70">Book in our app up to 4 hours before class.</p></div>
          <div><k.H2>Prices</k.H2><div className="mt-6">{priceList}</div></div>
        </div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.tall}>
          <k.H2>This month&apos;s personal bests</k.H2>
          <k.Prose className="mt-4"><p>Members of every level write their PBs on the board. A few from this month:</p></k.Prose>
          <div className="mt-6"><k.Table head={["Member", "Lift or test", "Result"]} rows={board.map(([a, b, c]) => [a, b, <b key="c" className="font-semibold">{c}</b>])} min="min-w-[360px]" /></div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Ascend Box" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>A gym where the coach knows your name</k.H2>
          <k.Prose className="mt-5">
            <p>Ascend Box is a coached gym, not a self-serve one. Every class has a coach who sets your weights, watches your technique and scales the workout to where you are that day.</p>
            <p>Everyone starts with the On-ramp: eight small-group sessions that teach the lifts and movements safely. After that, most members train three times a week, and some go on to Olympic lifting blocks or local competitions.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["16", "People per class, at most"], ["8", "On-ramp sessions"], ["6", "Weekday class times"], ["Free", "First class"]]} />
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
      <k.Banner title="Classes & prices" crumb={[["Classes & prices"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">No long-term contracts. Start with a free class, then the On-ramp.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H3>Prices</k.H3><div className="mt-4">{priceList}</div></div>
          <div><k.H3>Class times</k.H3><div className="mt-4">{timeTable}</div></div>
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
      <k.Banner title={s.name} crumb={[["Classes & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.tag}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="First class" price="Free" lines={[s.tag, "Every movement scales", "No long-term contract"]} button="Book a free class" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10 rounded-[6px] border border-[#1f2328]/10 bg-white p-6">
          <p className="text-sm opacity-60">Example workout</p>
          <h3 className="mt-1 font-teko text-3xl font-semibold uppercase">{s.wod.name} <span className="text-xl opacity-60">· {s.wod.type}</span></h3>
          <ul className="mt-3 space-y-1">{s.wod.parts.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="mt-12"><k.H3>A typical week</k.H3><div className="mt-4"><k.Table head={["Day", "Focus"]} rows={s.week.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} min="min-w-[320px]" /></div></div>
        <div className="mt-12"><k.H3>Good for</k.H3><div className="mt-4"><k.Ticks items={s.for} cols /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ab-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other classes</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.cta} />
      <k.Section><k.ContactCards note="Drop-ins from other gyms are welcome; bring a recent workout log." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.hiit} />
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
