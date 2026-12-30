import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, packs, services, team, to, week, type Service } from "./data";

/* Pulse HIIT Studio, the website: a group HIIT studio in Cyber City, Gurugram.
   White and hot pink with a dark header, Kanit + Rubik, a boutique-fitness layout with packs and the week's classes. */

const k = realSite({
  to, info, links,
  name: "Pulse HIIT Studio",
  sub: "Group HIIT · Gurugram",
  cta: "Book a free class",
  head: "font-kanit font-bold",
  colors: { ac: "#e11d74", acDark: "#bb155f", ink: "#111114", bg: "#f6f6f4", soft: "#f6e9ef", dark: "#141418" },
  radius: "10px",
  button: "999px",
  header: "dark",
  top: "First class free, no card needed · Lockers, showers and towels included",
  whatsapp: true,
  about: "A group HIIT studio in Cyber City, Gurugram. 30 to 50-minute classes, up to 20 people, heart-rate zones on screen.",
  where: "Level 2, Cyber City, DLF Phase 2. Two minutes from the metro.",
});

const t12 = (s: string) => s.split(" · ").map((t) => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`; }).join(" & ");
const fields = (preset?: string) => [
  ...contactFields,
  { name: "class", label: "Class", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Day", type: "date" as const, half: true },
  { name: "notes", label: "Injuries or questions? (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book your free class"
    sub="Your first class is free, any class, no card needed. We'll confirm on WhatsApp."
    fields={fields(preset)}
    submit="Book free class"
    success="You're in. We'll confirm on WhatsApp."
    side={<div className="mt-6 rounded-[10px] bg-white p-5"><p className="font-semibold">Bring</p><p className="mt-1 opacity-75">Trainers, a towel and water. Lockers, showers and a towel service are on site.</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>{s.dur} <span className="opacity-60">· {s.work}s on / {s.rest}s off</span></span> }));
const timetable = <k.Table head={["Day", "Class", "Times"]} rows={week.map(([d, c, t]) => [<b key="d" className="font-semibold">{d}</b>, c, t12(t)])} min="min-w-[420px]" />;
const packList = <k.PriceList items={packs.map((x) => [x.n, `${x.c} · ${x.per === "per month" ? "billed monthly" : `valid ${x.per}`}`, x.pr])} note="Free cancellation up to 4 hours before class." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Group HIIT · Cyber City, Gurugram"
        title="Short, hard workouts that fit your day."
        text="30 to 50-minute high-intensity classes with coaches who call out easier options for every move. Up to 20 people, one per station. Your first class is free."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a free class</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp us</k.Btn></>}
        note={<><span>4 classes ₹2,400</span><span>12 classes ₹5,900</span><span>Unlimited ₹7,900 a month</span></>}
      />
      <k.Section>
        <k.H2 sub="Every class has easier options. You set the intensity." more={["Classes & prices", to.services]}>Classes</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>This week</k.H2><div className="mt-6">{timetable}</div></div>
          <div><k.H2>Packs & membership</k.H2><div className="mt-6">{packList}</div></div>
        </div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.tall}>
          <k.H2>New to HIIT? Start here.</k.H2>
          <k.Prose className="mt-4"><p>Book any class as your free trial. Arrive ten minutes early and your coach will show you the stations and the heart-rate screen. Every interval has a walk, jog or no-jump option, called out live.</p></k.Prose>
          <div className="mt-6"><k.Ticks items={["Heart-rate straps lent free", "Lockers, showers and towel service", "Classes capped at 20", "Closed Sundays for recovery"]} /></div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Pulse" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[2]}>
          <k.H2>Hard work, kept short</k.H2>
          <k.Prose className="mt-5">
            <p>Pulse is a group training studio for people who want a proper workout in under an hour. Classes run on intervals, from Tabata&apos;s 20 seconds on and 10 off to Inferno&apos;s treadmill sprints, with heart-rate zones on the wall so you can see your effort.</p>
            <p>Our coaches teach every move in the warm-up and call out easier options throughout, so beginners and regulars train side by side.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["20", "People per class, at most"], ["5", "Class formats"], ["30–50 min", "Class length"], ["Free", "First class"]]} />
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
      <k.Banner title="Classes & prices" crumb={[["Classes & prices"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">Buy a class pack or go unlimited. Your first class is free.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H3>Packs & membership</k.H3><div className="mt-4">{packList}</div></div>
          <div><k.H3>Weekly timetable</k.H3><div className="mt-4">{timetable}</div></div>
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
      <k.Banner title={s.name} crumb={[["Classes & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.dur} · {s.work}s work, {s.rest}s rest</p></k.Banner>
      <k.WithAside aside={<k.Aside label="First class" price="Free" lines={[s.dur, `Peaks in heart-rate zone ${s.zone}`, "Easier options for every move"]} button="Book this class" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>How the class is built</k.H3><div className="mt-4"><k.Table head={["Part", "What you do"]} rows={s.blocks.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} min="min-w-[360px]" /></div></div>
        <div className="mt-12"><k.H3>Equipment</k.H3><div className="mt-4"><k.Ticks items={s.kit} cols /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ph-${s.slug}`} items={s.faq} /></div></div>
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
      <k.Section><k.ContactCards note="We're closed on Sundays for recovery. Message us on WhatsApp any time and we'll reply during studio hours." /></k.Section>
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
