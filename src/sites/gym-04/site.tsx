import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, packages, results, services, team, to, type Service } from "./data";

/* Peak Performance Lab, the website: a sports-science testing lab in Gachibowli, Hyderabad.
   Cool white and blue, Space Grotesk + Newsreader, a clinical, clear layout with tests, packages and prep notes. */

const k = realSite({
  to, info, links,
  name: "Peak Performance Lab",
  sub: "Sports science testing · Hyderabad",
  cta: "Book a test",
  head: "font-space-grotesk font-bold",
  colors: { ac: "#1f5eff", acDark: "#1749cc", ink: "#14213d", bg: "#f5f7fa", soft: "#e8eefb", dark: "#101a30" },
  radius: "8px",
  button: "6px",
  header: "bar",
  top: "Testing slots Mon – Sat, 6 am – 12 noon · Report within 48 hours",
  about: "A sports science lab on Gachibowli Stadium Road: VO₂max, lactate, force-plate, DEXA and return-to-play testing, supervised by physiologists.",
  where: "Gachibowli Stadium Road. Changing rooms and showers on site.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "test", label: "Test or package", type: "select" as const, options: [...services.map((s) => s.name), ...packages.map((x) => `${x.n} package`)], defaultValue: preset ?? `${packages[0].n} package`, half: true },
  { name: "sport", label: "Your sport", type: "text" as const, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "level", label: "Level", type: "select" as const, options: ["Recreational", "Club / state", "National or above"], half: true },
  { name: "notes", label: "Injuries or goals (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a test"
    sub="Choose a test or package. We'll confirm the slot and email your pre-test checklist and health questionnaire."
    fields={fields(preset)}
    submit="Request a slot"
    success="Thanks. We'll confirm your slot and send the checklist by email."
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><p className="font-semibold">Call the lab</p><a href={k.tel} className="mt-1 block text-2xl font-bold text-[#1f5eff]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Mon – Fri, 2 – 7 pm for questions</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span className="opacity-70">Test time {s.time}</span> }));
const packageCards = (
  <div className="grid gap-6 md:grid-cols-3">
    {packages.map((x) => (
      <div key={x.n} className={`rounded-[8px] border bg-white p-7 ${x.hot ? "border-[#1f5eff] shadow-sm" : "border-[#14213d]/10"}`}>
        {x.hot && <p className="mb-2 text-sm font-semibold text-[#1f5eff]">Most booked</p>}
        <h3 className="text-xl font-bold">{x.n}</h3>
        <p className="mt-2 text-3xl font-bold">{x.pr}</p>
        <div className="mt-5"><k.Ticks items={x.f} /></div>
      </div>
    ))}
  </div>
);

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Sports science testing · Gachibowli, Hyderabad"
        title="Know your numbers. Train with them."
        text="VO₂max, lactate, force-plate and DEXA testing, run by exercise physiologists. You leave with your real training zones and a plain-language report within 48 hours."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a test</k.Btn><k.Btn href={k.tel} kind="outline">Call {info.phone}</k.Btn></>}
        note={<><span>Baseline package ₹6,500</span><span>Supervised by physiologists</span><span>Report in 48 hours</span></>}
      />
      <k.Section>
        <k.H2 sub="Book a single test, or a package with a debrief." more={["Tests & packages", to.services]}>Tests</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 center sub="Every package includes a debrief with a physiologist.">Packages</k.H2>
        <div className="mt-10">{packageCards}</div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Examples of change between a first test and a re-test.">What athletes have measured</k.H2>
        <div className="mt-10"><k.Cards items={results.map((r) => ({ title: r.n, text: r.m, photo: r.photo, meta: <span>{r.from} → <b className="font-semibold">{r.to}</b></span> }))} /></div>
      </k.Section>
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>Not an athlete? Test anyway.</k.H2>
          <k.Prose className="mt-4"><p>Recreational runners, cyclists and gym-goers test with us too. Everyone fills in a health questionnaire first, and a physiologist supervises every test.</p></k.Prose>
          <div className="mt-6"><k.Ticks items={["Pre-test checklist by email", "Plain-language report and percentile bands", "A 12-week focus list", "Re-test every 8 to 12 weeks"]} /></div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About the lab" crumb={[["About us"]]} photo={p.gallery[3]} />
      <k.Section>
        <k.Split photo={p.s.coaching}>
          <k.H2>Testing you can train from</k.H2>
          <k.Prose className="mt-5">
            <p>Peak Performance Lab measures the things that decide how you should train: your aerobic ceiling, your lactate thresholds, how much power you produce and how evenly, and what your body is made of.</p>
            <p>Tests are run under the same conditions every time, so a re-test shows real change. Results come with a debrief, and we&apos;ll share them with your coach or physio if you ask us to.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["5", "Types of test"], ["48 hours", "Report turnaround"], ["8–12 weeks", "Re-test interval"], ["Squads", "Team testing days"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>The scientists</k.H2>
        <div className="mt-10 max-w-3xl"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Tests & packages" crumb={[["Tests & prices"]]} photo={p.s.cardio}><p className="mt-4 max-w-xl text-lg text-white/85">Packages are paid when you book. Slots can be moved free up to 24 hours before.</p></k.Banner>
      <k.Section><k.H2 center>Packages</k.H2><div className="mt-10">{packageCards}</div></k.Section>
      <k.Section tone="white">
        <k.PriceList title="Individual tests" items={services.map((s) => [s.name, s.line, s.time])} note={info.deposit} />
      </k.Section>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Tests & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">Test time {s.time}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Packages from" price={packages[0].pr} lines={[`Test time ${s.time}`, "Supervised by a physiologist", "Report within 48 hours"]} button="Book this test" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>What we measure</k.H3><div className="mt-4"><k.Table head={["Measure", "Reported as"]} rows={s.measures.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>How the test runs</k.H3><div className="mt-4"><k.Steps items={s.protocol} /></div></div>
        <div className="mt-12"><k.H3>How to prepare</k.H3><div className="mt-4"><k.Ticks items={s.prep} cols /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`pp-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other tests</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note="Testing runs in the mornings. For questions about tests or squad days, call between 2 and 7 pm." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[1]} />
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
