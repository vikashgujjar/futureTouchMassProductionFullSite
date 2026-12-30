import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { changes, faq, info, links, p, packs, services, team, to, words, type Service } from "./data";

/* Core Pilates Studio, the website: a small reformer studio on 14th Road, Khar West.
   Warm white and terracotta, DM Serif Display + Outfit, a soft boutique-studio layout with packs and class sizes. */

const k = realSite({
  to, info, links,
  name: "Core Pilates Studio",
  sub: "Reformer & mat Pilates · Khar West",
  cta: "Book the Intro Trio",
  head: "font-dm-serif",
  colors: { ac: "#a85a40", acDark: "#8a4732", ink: "#2a2622", bg: "#f8f5f0", soft: "#f0e6dc", dark: "#2a211c" },
  radius: "16px",
  button: "999px",
  header: "bar",
  top: "New to Pilates? Intro Trio: 3 reformer classes for ₹2,999",
  whatsapp: true,
  about: "A small Pilates studio on 14th Road, Khar West: reformer, mat, tower and barre, pre- and post-natal, and private sessions. Six people per reformer class.",
  where: "14th Road, Khar West. Grip socks at the desk for ₹450.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "class", label: "What would you like to book?", type: "select" as const, options: ["Intro Trio", ...services.map((s) => s.name)], defaultValue: preset ?? "Intro Trio", half: true },
  { name: "date", label: "Preferred day", type: "date" as const, half: true },
  { name: "notes", label: "Injuries, pregnancy or goals (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a class"
    sub="New to Pilates? Start with the Intro Trio. We'll confirm your spot by WhatsApp and ask about any injuries first."
    fields={fields(preset)}
    submit="Request a booking"
    success="Thank you. We'll confirm your class on WhatsApp."
    side={<div className="mt-6 rounded-[16px] bg-white p-5"><p className="font-semibold">Cancellation</p><p className="mt-1 opacity-75">Cancel up to 12 hours before a reformer class, or 4 hours before mat, for a full credit.</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span className="opacity-70">{s.size}</span> }));
const packList = <k.PriceList items={packs.map((x) => [x.n, `${x.d} · ${x.f.join(" · ")}`, x.pr])} note="Packs are paid in advance and are personal." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Pilates studio · Khar West, Mumbai"
        title="Reformer Pilates in classes of six."
        text="Strength, posture and a steady core, taught in small classes so someone is always checking your form. Reformer, mat, tower and barre, pre- and post-natal, and privates."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book the Intro Trio</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp us</k.Btn></>}
        note={<><span>Intro Trio ₹2,999</span><span>Ten pack ₹11,500</span><span>Unlimited ₹14,900 / 30 days</span></>}
      />
      <k.Section>
        <k.H2 sub="Every exercise can be made easier or harder with a spring." more={["Classes & prices", to.services]}>Classes</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.tall}>
          <k.H2>What changes with regular Pilates</k.H2>
          <div className="mt-6 space-y-4">{changes.map(([h, x]) => <div key={h}><p className="font-semibold">{h}</p><p className="opacity-75">{x}</p></div>)}</div>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Packs</k.H2><div className="mt-6">{packList}</div></div>
          <div><k.H2>From members</k.H2><div className="mt-6 space-y-6">{words.map(([q, n]) => <figure key={n} className="rounded-[16px] bg-white p-6"><blockquote className="text-lg">&ldquo;{q}&rdquo;</blockquote><figcaption className="mt-3 text-sm opacity-70">{n}</figcaption></figure>)}</div></div>
        </div>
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
        <k.Split photo={p.gallery[3]}>
          <k.H2>Small classes, careful teaching</k.H2>
          <k.Prose className="mt-5">
            <p>Meher Kapoor opened Core Pilates on 14th Road with six reformers and a simple rule: never more people than an instructor can properly watch. That&apos;s still six on the reformer, ten on the mat and four in pre- and post-natal sessions.</p>
            <p>Every new member starts with the Intro Trio, where we teach the set-up, springs and breathing. If you&apos;re recovering from an injury, we start with a private session and work alongside your physio&apos;s advice.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["6", "People per reformer class"], ["4", "In pre- & post-natal"], ["5", "Class types"], ["₹2,999", "Intro Trio"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Instructors</k.H2>
        <div className="mt-10 max-w-3xl"><k.Team items={people} round /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Classes & prices" crumb={[["Classes & prices"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Start with the Intro Trio, then choose a pack or go unlimited.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H3>Packs</k.H3><div className="mt-4">{packList}</div></div>
          <k.PriceList title="Class sizes" items={services.map((s) => [s.name, s.line, s.size])} note={info.deposit} />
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
      <k.Banner title={s.name} crumb={[["Classes & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.size}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Start with" price="₹2,999" lines={["Intro Trio, 3 reformer classes", s.size, "Grip socks included"]} button="Book the Intro Trio" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>What it works on</k.H3><div className="mt-4"><k.Table head={["Focus", "How"]} rows={s.focus.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>How a class goes</k.H3><div className="mt-4"><k.Steps items={s.flow} /></div></div>
        <div className="mt-12"><k.H3>Good for</k.H3><div className="mt-4"><k.Ticks items={s.for} cols /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`cp-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other classes</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="Sunday sessions are private 1:1s, by appointment only." /></k.Section>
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
