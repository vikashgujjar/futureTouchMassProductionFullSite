import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { chat, combos, crew, green, info, links, menu, p, reviews, services, stories, to, type Service } from "./data";

/* Glow Theory, the website: a young, late-opening hair, skin and nails salon in Khar. White and berry, Outfit,
   round corners. */

const k = realSite({
  to, info, links,
  name: "Glow Theory",
  sub: "Hair · Skin · Nails · Khar West",
  cta: "Book now",
  head: "font-outfit font-bold tracking-[-0.02em]",
  colors: { ac: "#b0306a", acDark: "#8e2455", ink: "#1f1a24", bg: "#ffffff", soft: "#f8f0f5", dark: "#1f1a24" },
  radius: "16px",
  button: "999px",
  top: "Open every day, 11 am – 10 pm · Shop 7, Linking Road, Khar West",
  whatsapp: true,
  about: "A hair, skin and nails salon on Linking Road, open every day till 10 pm. Student prices Monday to Thursday.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Service", type: "select" as const, options: [...services.map((s) => s.name), "Something from the menu"], defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, required: true, half: true },
  { name: "time", label: "Preferred time", type: "select" as const, options: ["11 am – 2 pm", "2 – 6 pm", "6 – 10 pm"], half: true },
  { name: "student", label: "Student?", type: "select" as const, options: ["No", "Yes, I'll bring my college ID"], half: true },
  { name: "notes", label: "Anything we should know? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => <k.Book title="Book an appointment" sub="Book here or on WhatsApp. Walk-ins are welcome, but weekends get busy." fields={fields(preset)} submit="Request booking" success="We'll WhatsApp you shortly to confirm your slot." />;
const people = crew.map((c, i) => ({ name: c.name, role: c.role, photo: p.team[i] }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: s.tag, title: s.name, text: s.lasts, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.time}</span></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        tone="soft"
        kicker="Salon in Khar West, Mumbai · open till 10 pm"
        title="Hair, skin and nails, open late every day."
        text="Facials, colour, cuts and gel nails at honest prices, with 20% off for students Monday to Thursday. Walk in or book ahead."
        photo={p.hero}
        photo2={p.s.nails}
        actions={<><k.Btn href={k.ctaHref}>Book now</k.Btn><k.Btn href={to.services} kind="outline">See prices</k.Btn></>}
        note={<><span>Open 11 am – 10 pm, 7 days</span><span>Student pricing</span><span>Pets welcome</span></>}
      />
      <k.Section tone="white">
        <k.H2 sub="Our most booked services." more={["Full menu", to.services]}>Popular right now</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} cols={4} aspect="aspect-square" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Book two together and save.">Combos</k.H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {combos.map(([n, d, was, now]) => <div key={n} className="rounded-[16px] border border-[#1f1a24]/10 bg-white p-6"><p className="text-xl font-bold">{n}</p><p className="mt-1 opacity-70">{d}</p><p className="mt-4"><span className="text-2xl font-bold text-[#b0306a]">{now}</span> <s className="opacity-50">{was}</s></p></div>)}
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.about}>
          <k.H2>How we do things</k.H2>
          <div className="mt-6"><k.Ticks items={green} /></div>
        </k.Split>
      </k.Section>
      <k.Section tone="soft"><k.H2 center>Reviews</k.H2><div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.s])} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Glow Theory" crumb={[["About us"]]} photo={p.about} />
      <k.Section tone="white">
        <k.H2>From a bedroom in Khar to Linking Road</k.H2>
        <div className="mt-10"><k.Cards cols={4} aspect="aspect-[4/3]" items={stories.map(([y, t, x, ph]) => ({ kicker: y, title: t, text: x, photo: ph }))} /></div>
      </k.Section>
      <k.Section tone="soft"><k.H2 sub="Fourteen of us now. These three lead the team.">The team</k.H2><div className="mt-10"><k.Team items={people} round /></div></k.Section>
      <k.Section tone="white"><k.H2>What you won&apos;t get here</k.H2><div className="mt-6 max-w-xl"><k.Ticks items={["No surprise add-ons on the bill", "No judgement about DIY bleach", "No pressure to buy products", "No rushing you out of the chair"]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Menu & prices" crumb={[["Services & prices"]]} photo={p.s.color}><p className="mt-4 max-w-xl text-lg text-white/85">Prices include GST. 20% off for students, Monday to Thursday.</p></k.Banner>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={4} aspect="aspect-square" /></k.Section>
      <k.Section tone="soft">
        <div className="grid gap-12 md:grid-cols-3">{Object.entries(menu).map(([g, items]) => <k.PriceList key={g} title={g} items={items.map(([n, pr]) => [n, undefined, pr])} />)}</div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.time}</p></k.Banner>
      <k.WithAside aside={<k.Aside price={s.price} lines={[s.time, s.lasts]} button="Book this" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.tea}</p>
        <div className="mt-12"><k.H3>How it works</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks cols items={s.includes} /></div></div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-[16px] bg-[#eef7ef] p-5"><p className="font-semibold">Afterwards, do</p><ul className="mt-2 list-disc space-y-1 pl-5 opacity-80">{s.dos.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="rounded-[16px] bg-[#fbeeee] p-5"><p className="font-semibold">Afterwards, avoid</p><ul className="mt-2 list-disc space-y-1 pl-5 opacity-80">{s.donts.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`gt-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="soft"><k.H2>You might also like</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug))} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section tone="white"><k.ContactCards note="Walk-ins welcome. Weekends are busiest after 4 pm." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.skin} />
      <k.Section tone="white" narrow><k.FaqGroups groups={Object.entries(chat)} /></k.Section>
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
