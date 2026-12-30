import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { coach, faq, info, links, p, services, steps, stories, to, type Service } from "./data";

/* Coach Arjun Rao, the website: an independent online and in-person strength coach in Anna Nagar, Chennai.
   Warm white, navy and burnt orange, Gloock + Plus Jakarta Sans, a personal-coach layout with prices and a discovery call. */

const k = realSite({
  to, info, links,
  name: "Coach Arjun Rao",
  sub: "Online & in-person coaching · Chennai",
  cta: "Book a free call",
  head: "font-gloock",
  colors: { ac: "#c2410c", acDark: "#9d340a", ink: "#101828", bg: "#f8f6f1", soft: "#efe8dc", dark: "#101828" },
  radius: "12px",
  button: "8px",
  header: "bar",
  top: "Online coaching ₹9,000 a month · In-person slots in Anna Nagar, weekday mornings",
  whatsapp: true,
  about: "Strength and nutrition coaching by Arjun Rao, online anywhere or in person in Anna Nagar, Chennai. Weekly check-ins, three-month minimum.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "plan", label: "Coaching type", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "setup", label: "Where do you train?", type: "select" as const, options: ["Full gym", "Home setup", "Bodyweight only", "Not training yet"], half: true },
  { name: "goal", label: "Your main goal", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a free discovery call"
    sub="30 minutes to talk about your goals, history and schedule. No obligation, and I'll tell you honestly if I'm not the right coach for you."
    fields={fields(preset)}
    submit="Request a call"
    success="Thanks. I'll message you within 24 hours to fix a time."
    side={<div className="mt-6 rounded-[12px] bg-white p-5"><p className="font-semibold">Message me</p><a href={k.wa} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xl font-bold text-[#c2410c]">WhatsApp {info.phone}</a><p className="mt-1 text-sm opacity-70">Replies within 24 hours, Mon – Sat</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.format}</span></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Strength & nutrition coach · Chennai and online"
        title="Get strong, lose fat and keep it off, with a coach who checks in every week."
        text="Training built around your calendar and equipment, a flexible nutrition plan, and a real reply to every Sunday check-in. Online anywhere, or in person in Anna Nagar."
        photo={coach.photo}
        actions={<><k.Btn href={k.ctaHref}>Book a free call</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp me</k.Btn></>}
        note={<><span>Online ₹9,000 a month</span><span>Hybrid ₹18,000 a month</span><span>3-month minimum</span></>}
      />
      <k.Section>
        <k.H2 sub="Every plan includes training, nutrition and weekly check-ins." more={["Coaching & prices", to.services]}>Ways to work with me</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>How coaching works</k.H2>
        <div className="mt-8"><k.Steps items={steps} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Everyone's results are different. These clients stuck with it for months.">Client stories</k.H2>
        <div className="mt-10"><k.Cards items={stories.map((s) => ({ title: s.n, kicker: s.r, text: `“${s.q}”`, photo: s.photo }))} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Arjun" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={coach.photo}>
          <k.H2>Coaching for people who have restarted too many times</k.H2>
          <k.Prose className="mt-5">
            <p>I&apos;m Arjun Rao, a strength coach based in Anna Nagar. Most of my clients are busy professionals who know what to do but can&apos;t make it stick. My job is to build a plan that fits your actual week, and to keep adjusting it with you.</p>
            <p>I take six new clients a month so every check-in gets a proper reply. There are no meal plans to follow perfectly, just a flexible framework and habits that last. The aim is that one day you won&apos;t need me.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["Weekly", "Check-ins and plan changes"], ["24 hours", "Reply time, Mon – Sat"], ["6", "New clients a month"], ["3 months", "Minimum commitment"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>How it works</k.H2>
        <div className="mt-8"><k.Steps items={steps} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Coaching & prices" crumb={[["Coaching & prices"]]} photo={p.hero}><p className="mt-4 max-w-xl text-lg text-white/85">Billed monthly in advance, with a three-month minimum. Then cancel any time with a month&apos;s notice.</p></k.Banner>
      <k.Section>
        <k.PriceList title="Prices" items={services.map((s) => [s.name, s.format, s.price])} note="Payment by UPI or card. In-person sessions are on weekday mornings in Anna Nagar." />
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
      <k.Banner title={s.name} crumb={[["Coaching & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.format}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Price" price={s.price} lines={[s.format, "Weekly check-ins", "3-month minimum"]} button="Book a free call" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>A typical week</k.H3><div className="mt-4"><k.Table head={["Day", "What you do"]} rows={s.week.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} min="min-w-[320px]" /></div></div>
        <div className="mt-12"><k.H3>What to expect</k.H3><div className="mt-4"><k.Ticks items={s.marks.map(([w, t]) => `Around week ${w}: ${t.toLowerCase()}`)} /></div></div>
        <div className="mt-12"><k.H3>Good for</k.H3><div className="mt-4"><k.Ticks items={s.for} cols /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ar-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other options</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards note="In-person sessions are by appointment only, on weekday mornings. There is no walk-in gym at this address." /></k.Section>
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
