import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { info, links, p, propositions, qa, reviews, services, team, timeline, to, type Service } from "./data";

/* Studio Kesh, the website: a cutting and colour studio in Bandra. White, black and terracotta, Space Grotesk,
   square corners, a dark header. */

const k = realSite({
  to, info, links,
  name: "Studio Kesh",
  sub: "Hair studio · Bandra West",
  cta: "Book a chair",
  head: "font-space-grotesk font-semibold tracking-[-0.02em]",
  colors: { ac: "#a4472b", acDark: "#85391f", ink: "#171717", bg: "#ffffff", soft: "#f3f1ee", dark: "#171717" },
  radius: "0px",
  header: "dark",
  top: "Tue – Sun, 10 am – 9 pm · 14 Chapel Road, Bandra West",
  whatsapp: true,
  about: "A cutting and colour studio on Chapel Road since 2016. Seven senior stylists, fixed prices, one guest per chair.",
});

const groups = ["Cut", "Colour", "Care"] as const;
const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Service", type: "select" as const, options: services.map((s) => s.s), defaultValue: preset ?? services[0].s, half: true },
  { name: "stylist", label: "Stylist", type: "select" as const, options: ["First available", ...team.map((t) => t.name)], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, required: true, half: true },
  { name: "time", label: "Preferred time", type: "select" as const, options: ["Morning", "Afternoon", "Evening"], half: true },
  { name: "notes", label: "Anything we should know? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => <k.Book title="Book a chair" sub="We confirm every booking within 30 minutes during studio hours." fields={fields(preset)} submit="Request booking" success="We'll call or WhatsApp you within 30 minutes to confirm." />;
const people = team.map((t, i) => ({ name: t.name, role: t.role, text: `${t.years} years cutting and colouring`, photo: p.team[i] }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: s.group, title: s.s, text: s.suits, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.d}</span></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Hair studio in Bandra West, Mumbai"
        title="Good haircuts, fixed prices."
        text="Seven senior stylists, one guest per chair, and a proper consultation before every cut. Long hair is never a surcharge."
        photo={p.about}
        actions={<><k.Btn href={k.ctaHref}>Book a chair</k.Btn><k.Btn href={to.services} kind="ghost">See prices</k.Btn></>}
      />
      <k.Strip items={[["Tue – Sun, 10 am – 9 pm", "Closed Mondays"], ["Cuts from ₹1,600", "Fixed prices, GST included"], ["14 Chapel Road", "Bandra West, first floor"]]} />
      <k.Section>
        <k.H2 sub="Prices are fixed and include GST." more={["Full price list", to.services]}>Services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services.slice(0, 3))} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>How we work</k.H2>
        <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {propositions.map(([, t, x]) => <div key={t} className="border-t-2 border-[#171717] pt-4"><p className="text-lg font-semibold">{t}</p><p className="mt-1 opacity-70">{x}</p></div>)}
        </div>
      </k.Section>
      <k.Section>
        <k.H2 sub="Every stylist has at least eight years behind the chair.">Our stylists</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      <k.Section tone="dark">
        <k.H2 light center>What clients say</k.H2>
        <div className="mt-10"><k.Reviews light items={reviews.map((r) => [r.q, r.n, r.s])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About the studio" crumb={[["About us"]]} photo={p.gallery[3]} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>A former printing press on Chapel Road</k.H2>
          <k.Prose className="mt-5">
            <p>Rhea Kapoor opened Studio Kesh in 2016 with three chairs. We now have eight chairs, seven senior stylists and a long colour bar, and we still work one guest per chair.</p>
            <p>There are no junior stylists practising on paying guests, prices are fixed, and you leave knowing a two-minute routine rather than carrying four new bottles.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our story</k.H2>
        <div className="mt-8"><k.Table head={["Year", "What happened"]} rows={timeline.map(([y, x]) => [y, x])} min="min-w-[420px]" /></div>
      </k.Section>
      <k.Section><k.H2>Our stylists</k.H2><div className="mt-10"><k.Team items={people} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.hair}><p className="mt-4 max-w-xl text-lg text-white/85">Fixed prices, GST included. No surcharge for long hair.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-3">
          {groups.map((g) => <k.PriceList key={g} title={g} items={services.filter((s) => s.group === g).map((s) => [s.s, `${s.d} · ${s.upkeep}`, s.price])} />)}
        </div>
        <p className="mt-6 text-sm opacity-60">Balayage and keratin are held with a 20% deposit, deducted from your bill. Colour needs a free patch test 48 hours before.</p>
      </k.Section>
      <k.Section tone="soft"><k.Cards items={cards(services)} /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.s} crumb={[["Services & prices", to.services], [s.s]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.d}</p></k.Banner>
      <k.WithAside aside={<k.Aside price={s.price} lines={[s.d, s.upkeep]} button="Book this service" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <k.Prose className="mt-6"><p>{s.text}</p></k.Prose>
        <p className="mt-6 border-l-4 border-[#a4472b] bg-[#f3f1ee] p-4"><b className="font-semibold">Good for:</b> {s.suits}</p>
        <div className="mt-12"><k.H3>The appointment, step by step</k.H3><div className="mt-4"><k.Table head={["Step", "Time", "What happens"]} rows={s.phases.map(([n, m, x]) => [n, `${m} min`, x])} /></div></div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks items={s.includes} /></div></div>
          <div><k.H3>Aftercare</k.H3><div className="mt-4"><k.Ticks items={s.after} /></div></div>
        </div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`sk-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="soft"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug).slice(0, 3))} /></div></k.Section>
      {book(s.s)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.color} />
      <k.Section><k.ContactCards note="First floor, no lift. Call ahead and we'll arrange a ground-floor chair." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[0]} />
      <k.Section narrow><k.FaqGroups groups={Object.entries(qa).map(([g, items]) => [g.replace(/^\(\d+\)\s*/, ""), items])} /></k.Section>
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
  services: services.map(({ slug, s }) => ({ slug, name: s })),
};

export default site;
