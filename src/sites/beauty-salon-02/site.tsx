import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { addOns, growth, info, leaveOut, links, p, questions, reviews, services, team, to, type Service } from "./data";

/* Bloom & Bare, the website: a natural-ingredients salon in Indiranagar. Sage and linen, Fraunces + DM Sans,
   centred logo, rounded buttons. */

const k = realSite({
  to, info, links,
  name: "Bloom & Bare",
  sub: "Natural hair & skin studio · Indiranagar",
  cta: "Book now",
  head: "font-fraunces",
  colors: { ac: "#3f6b4a", acDark: "#2f5238", ink: "#1d2a1f", bg: "#fbf9f4", soft: "#eef0e6", dark: "#1d2a1f" },
  radius: "12px",
  button: "999px",
  header: "center",
  top: "Wed – Mon, 10 am – 7 pm · 12th Main, Indiranagar",
  whatsapp: true,
  about: "A small studio for haircuts, plant-based colour, facials and massage, using house-made oils and rinses. Open since 2021.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Service", type: "select" as const, options: [...services.map((s) => s.name), "Not sure yet"], defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, required: true, half: true },
  { name: "notes", label: "Allergies, curl type or anything else (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => <k.Book title="Book an appointment" sub="Send a request and we'll confirm on WhatsApp within the hour, during studio hours." fields={fields(preset)} submit="Request appointment" success="We'll confirm your appointment on WhatsApp shortly." />;
const people = team.map((t, i) => ({ name: t.name, role: t.role, text: t.bio, photo: p.team[i] }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.desc, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.duration}</span></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Hair & skin salon in Indiranagar, Bengaluru"
        title="Natural haircare, facials and massage."
        text="Dry cuts that follow your natural fall, ammonia-free colour, and facials with fresh, house-made ingredients. No rush, no hard sell."
        photo={p.hero}
        photo2={p.s.skin}
        actions={<><k.Btn href={k.ctaHref}>Book an appointment</k.Btn><k.Btn href={to.services} kind="outline">Services & prices</k.Btn></>}
        note={<><span>Vegan, cruelty-free products</span><span>Patch tests for all colour</span><span>Refill bar</span></>}
      />
      <k.Section>
        <k.H2 sub="Four signature services. Smaller treatments are on the price list." more={["All services & prices", to.services]}>Our services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} cols={4} aspect="aspect-[4/3]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.about}>
          <k.H2>What we leave out</k.H2>
          <k.Prose className="mt-4"><p>Everything we use is mixed in the studio or bought from small makers, and every ingredient is listed on the card you take home.</p></k.Prose>
          <div className="mt-6"><k.Ticks cols items={leaveOut.map((x) => `No ${x.toLowerCase()}`)} /></div>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Seven of us: four stylists, two therapists and a studio manager.">Meet the team</k.H2>
        <div className="mt-10"><k.Team items={people} round /></div>
      </k.Section>
      <k.Section>
        <k.H2 center>What our guests say</k.H2>
        <div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.s])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Bloom & Bare" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>From a balcony garden to 12th Main</k.H2>
          <k.Prose className="mt-5">
            <p>Meera Krishnan started mixing hibiscus rinses and aloe masks for friends on her balcony in Domlur in 2016. Two years later she rented a chair in a friend&apos;s salon, and the waiting list grew by word of mouth.</p>
            <p>In 2021 we opened our own studio: two rooms, a skylight, and a terrace where we grow aloe and tulsi. Today there are seven of us.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>Our story</k.H2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {growth.map(([y, t, x]) => <li key={y} className="border-t-2 border-[#3f6b4a] pt-4"><p className="font-semibold text-[#3f6b4a]">{y}</p><p className="mt-1 font-semibold">{t}</p><p className="mt-1 text-sm opacity-70">{x}</p></li>)}
        </ol>
      </k.Section>
      <k.Section tone="soft"><k.H2>Meet the team</k.H2><div className="mt-10"><k.Team items={people} round /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.hair}><p className="mt-4 max-w-xl text-lg text-white/85">Prices include GST. Every service starts with a short consultation.</p></k.Banner>
      <k.Section><div><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></div></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Services" items={services.map((s) => [s.name, s.duration, s.price])} />
          <k.PriceList title="Add-ons" items={addOns.map(([n, t, pr]) => [n, t, pr])} note="Add-ons can be booked on their own or added to any service." />
        </div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.duration}</p></k.Banner>
      <k.WithAside aside={<k.Aside price={s.price} lines={[s.duration, `Repeat every ${s.season.toLowerCase()}`]} button="Book this service" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.standfirst}</p>
        <k.Prose className="mt-6">{s.body.map((x) => <p key={x.slice(0, 24)}>{x}</p>)}</k.Prose>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks items={s.includes} /></div></div>
          <div><k.H3>Key ingredients</k.H3><dl className="mt-4 space-y-3">{s.ingredients.map(([n, x]) => <div key={n}><dt className="font-semibold">{n}</dt><dd className="text-sm opacity-70">{x}</dd></div>)}</dl></div>
        </div>
        <div className="mt-12"><k.H3>How the appointment goes</k.H3><div className="mt-4"><k.Steps items={s.steps.map(([, x], i) => [["Welcome", "The work", "The ritual", "The finish"][i], x])} /></div></div>
        <div className="mt-12"><k.H3>Aftercare</k.H3><div className="mt-4 grid gap-4 sm:grid-cols-3">{s.aftercare.map(([h, x]) => <div key={h} className="rounded-[12px] bg-[#eef0e6] p-4"><p className="font-semibold">{h}</p><p className="mt-1 text-sm opacity-70">{x}</p></div>)}</div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`bb-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug))} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.color} />
      <k.Section narrow><k.FaqGroups groups={Object.entries(questions)} /></k.Section>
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
