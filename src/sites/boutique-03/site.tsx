import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { archive, crew, drop, faq, info, links, p, rules, services, sizes, to, type Service } from "./data";

/* Thread & Theory, the website: a small-batch streetwear label with a store on Chapel Road, Bandra.
   White and black with a hot orange accent, Anton headings, a simple shop-style layout with prices and a size guide. */

const k = realSite({
  to, info, links,
  name: "Thread & Theory",
  sub: "Streetwear · Chapel Road, Bandra",
  cta: "Get drop alerts",
  head: "font-anton uppercase tracking-wide",
  colors: { ac: "#ef5a24", acDark: "#c9461a", ink: "#151515", bg: "#ffffff", soft: "#f3f1ec", dark: "#151515" },
  radius: "0px",
  button: "0px",
  header: "dark",
  top: "Next drop: Saturday, 6 pm IST · Free shipping over ₹3,000",
  whatsapp: true,
  about: "A small-batch streetwear label cut and printed in Mumbai. New drops every other Saturday, online and at our Chapel Road store in Bandra.",
  where: "7 Chapel Road, Bandra West. Free denim hemming while you wait.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "topic", label: "What's it about?", type: "select" as const, options: ["Drop alerts", ...services.map((s) => s.name), "An order"], defaultValue: preset ?? "Drop alerts", half: true },
  { name: "size", label: "Your usual size", type: "select" as const, options: sizes.map((s) => s[0]), half: true },
  { name: "notes", label: "Message (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Get drop alerts"
    sub="We'll message you 10 minutes before each drop goes live. Or ask us anything about an order, sizing or the print studio."
    fields={fields(preset)}
    submit="Send"
    success="You're on the list. We'll be in touch."
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const dropCards = drop.map((d) => ({ title: d.t, photo: d.photo, kicker: d.tag, meta: <b className="font-semibold">{d.pr}</b> }));
const sizeTable = <k.Table head={["Size", "Chest (cm)", "Length (cm)", "Fit"]} rows={sizes.map((s) => [<b key="s" className="font-semibold">{s[0]}</b>, s[1], s[2], s[3]])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Drop 017 · Signal"
        title="Six new pieces. Saturday, 6 pm."
        text="Cut and printed in Mumbai, 200 of each, online and in our Bandra store at the same time. When a drop sells out, it doesn't come back."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Get drop alerts</k.Btn><k.Btn href={to.service("drop-017")} kind="outline">See the drop</k.Btn></>}
        note={<><span>Tees from ₹2,499</span><span>Free shipping over ₹3,000</span><span>Exchanges within 7 days</span></>}
      />
      <k.Section>
        <k.H2 sub="Prices include GST. One of each piece per person." more={["Shop & drops", to.services]}>Drop 017</k.H2>
        <div className="mt-10"><k.Cards items={dropCards} cols={3} aspect="aspect-[4/5]" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>More from Thread &amp; Theory</k.H2>
        <div className="mt-10"><k.Cards items={cards(services.slice(1))} cols={4} aspect="aspect-square" /></div>
      </k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Size guide</k.H2><p className="mt-3 opacity-75">We cut oversized. Size down for a regular fit. Measured flat.</p><div className="mt-6">{sizeTable}</div></div>
          <div><k.H2>Drop rules</k.H2><div className="mt-6"><k.Table head={["Rule", "What it means"]} rows={rules.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        </div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About us" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={crew[0].photo}>
          <k.H2>Small runs, made in Mumbai</k.H2>
          <k.Prose className="mt-5">
            <p>{crew[0].n} started Thread &amp; Theory with a screen-print table and a plan: make a few pieces really well, then move on. Every drop is cut, sewn and printed in Mumbai, in runs of around 200.</p>
            <p>The Chapel Road store is where each drop launches in person. Try everything on, get your jeans hemmed while you wait, and come back on drop night.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>The team</k.H2>
        <div className="mt-8 max-w-3xl"><k.Team items={crew.map((c) => ({ name: c.n, role: c.r, photo: c.photo }))} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Past drops</k.H2>
        <div className="mt-8"><k.Table head={["Drop", "Name", "What was in it"]} rows={archive.map(([a, b, c]) => [<b key="a" className="font-semibold">{a}</b>, b, c])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Shop & drops" crumb={[["Shop & drops"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">The current drop, raffles, the print studio and the Bandra store.</p></k.Banner>
      <k.Section>
        <k.PriceList title="Drop 017 prices" items={drop.map((d) => [d.t, d.code, d.pr])} note="Free shipping over ₹3,000; ₹150 below that. Drops ship from Monday." />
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
      <k.Banner title={s.name} crumb={[["Shop & drops", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Get drop alerts" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>How it works</k.H3><div className="mt-4"><k.Steps items={s.how} /></div></div>
        {slug === "drop-017" && <div className="mt-12"><k.H3>Size guide</k.H3><div className="mt-4">{sizeTable}</div></div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`tt-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Also from us</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note="Questions about an order? Send your order number on WhatsApp and we'll reply the same day." /></k.Section>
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
