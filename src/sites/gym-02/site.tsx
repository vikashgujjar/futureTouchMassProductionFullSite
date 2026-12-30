import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, notes, p, packs, services, team, to, week, type Service } from "./data";

/* Flow Yoga Loft, the website: a small yoga studio in Indiranagar, Bengaluru.
   Warm white and sage, Young Serif + Mulish, a calm studio layout with the weekly timetable and class packs. */

const k = realSite({
  to, info, links,
  name: "Flow Yoga Loft",
  sub: "Yoga studio · Indiranagar",
  cta: "Book a class",
  head: "font-young-serif",
  colors: { ac: "#4f7a63", acDark: "#3d604d", ink: "#232a33", bg: "#f7f6f1", soft: "#eaefe8", dark: "#1f2a25" },
  radius: "14px",
  button: "999px",
  header: "center",
  top: "First class? Try any drop-in for ₹900 · Mats and props provided",
  about: "A small yoga studio on the 3rd floor in Indiranagar. Hatha, Vinyasa, Ashtanga, Yin, breathwork and prenatal classes, capped at 14 mats.",
  where: "3rd floor, 12th Main, HAL 2nd Stage. Lift available.",
});

const t12 = (t: string) => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`; };
const fields = (preset?: string) => [
  ...contactFields,
  { name: "class", label: "Class", type: "select" as const, options: [...services.map((s) => s.name), "Beginners' Foundations", "Not sure, advise me"], defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Preferred day", type: "date" as const, half: true },
  { name: "notes", label: "Injuries or anything we should know? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a class"
    sub="Tell us which class and when. We'll confirm your mat by phone or message. Classes are capped at 14 mats."
    fields={fields(preset)}
    submit="Reserve my mat"
    success="Thank you. We'll confirm your mat shortly."
    side={<div className="mt-6 rounded-[14px] bg-white p-5"><p className="font-semibold">Call the studio</p><a href={k.tel} className="mt-1 block text-2xl text-[#4f7a63]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Cancel up to 4 hours before without losing a class</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>{s.length} <span className="opacity-60">· with {s.teacher}</span></span> }));
const timetable = <k.Table head={["Day", "Classes"]} rows={Object.entries(week).map(([d, list]) => [<b key="d" className="font-semibold">{d}</b>, <span key="c">{list.map(([t, n, who, len]) => `${t12(t)} ${n} (${who}, ${len})`).join(" · ")}</span>])} min="min-w-[560px]" />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Yoga studio · Indiranagar, Bengaluru"
        title="Small yoga classes, taught with care."
        text="Hatha, Vinyasa, Ashtanga, Yin and prenatal yoga in a light-filled studio on 12th Main. Never more than 14 mats, and everything you need is provided."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a class</k.Btn><k.Btn href={to.services} kind="outline">See the timetable</k.Btn></>}
        note={<><span>Drop-in ₹900</span><span>10 classes ₹7,500</span><span>Unlimited ₹6,000 a month</span></>}
      />
      <k.Section>
        <k.H2 sub="Every class has options to soften or deepen each pose." more={["Classes & prices", to.services]}>Our classes</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="Reserve your mat online or by phone.">This week&apos;s timetable</k.H2>
        <div className="mt-8">{timetable}</div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.tall}>
          <k.H2>Your first class</k.H2>
          <div className="mt-6 space-y-4">{notes.map(([h, x]) => <div key={h}><p className="font-semibold">{h}</p><p className="opacity-75">{x}</p></div>)}</div>
          <div className="mt-8"><k.Btn href={k.ctaHref}>Book Beginners&apos; Foundations</k.Btn></div>
        </k.Split>
      </k.Section>
      <k.Section>
        <k.H2 center>Prices</k.H2>
        <div className="mx-auto mt-8 max-w-2xl"><k.PriceList items={packs.map(([a, b, c]) => [a, c, b])} note="Class packs are valid for 3 months from your first class." /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About the studio" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>A quiet room above 12th Main</k.H2>
          <k.Prose className="mt-5">
            <p>Flow Yoga Loft is a single studio room on the third floor, with round windows, wooden floors and space for fourteen mats. We keep classes small so every teacher knows your name, your injuries and how your practice is changing.</p>
            <p>Our three teachers cover everything from strong Ashtanga to slow Yin and sound, plus breathwork and prenatal yoga. Mats, blocks, straps and bolsters are washed and ready, so you only need to bring yourself.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["14", "Mats per class, at most"], ["3", "Teachers"], ["7 days", "Classes every day"], ["₹900", "Drop-in class"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our teachers</k.H2>
        <div className="mt-10"><k.Team items={people} round /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Classes & prices" crumb={[["Classes & prices"]]} photo={p.gallery[5]}><p className="mt-4 max-w-xl text-lg text-white/85">Drop in for ₹900, or save with a class pack or unlimited membership.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Prices" items={packs.map(([a, b, c]) => [a, c, b])} note={info.deposit} />
          <k.PriceList title="Classes" items={services.map((s) => [s.name, `with ${s.teacher}`, s.length])} />
        </div>
      </k.Section>
      <k.Section tone="white"><k.H2>Weekly timetable</k.H2><div className="mt-8">{timetable}</div></k.Section>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Classes & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.length} · with {s.teacher}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Drop-in" price="₹900" lines={[s.length, `Taught by ${s.teacher}`, "Mats and props provided"]} button="Book this class" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.Table head={["", "Details"]} rows={s.feel.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} min="min-w-[320px]" /></div>
        <div className="mt-12"><k.H3>How the class goes</k.H3><div className="mt-4"><k.Steps items={s.arc} /></div></div>
        <div className="mt-12"><k.H3>What to bring</k.H3><div className="mt-4"><k.Ticks items={s.bring} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`fy-${s.slug}`} items={s.faq} /></div></div>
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
      <k.Section><k.ContactCards note="Please arrive ten minutes before class. The studio door opens 15 minutes before the first class of the day." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[2]} />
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
