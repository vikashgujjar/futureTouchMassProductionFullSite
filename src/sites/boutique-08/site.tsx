import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, pledge, services, sizes, to, words, type Service } from "./data";

/* Petite Pastel, the website: a children's clothing shop on Velachery Main Road, Chennai.
   Warm white with a soft coral accent, Bricolage Grotesque headings, a friendly shop layout with a size-by-height guide. */

const k = realSite({
  to, info, links,
  name: "Petite Pastel",
  sub: "Children's clothing · Velachery, Chennai",
  cta: "Book a play-and-shop visit",
  head: "font-bricolage font-bold",
  colors: { ac: "#d4496f", acDark: "#b13a5b", ink: "#3b3355", bg: "#fffcf8", soft: "#fdf0ea", dark: "#2f2846" },
  radius: "18px",
  button: "999px",
  header: "bar",
  top: "Open every day, 10:30 am – 9 pm · Free size exchanges within 7 days",
  whatsapp: true,
  about: "A children's clothing shop in Velachery: organic cotton clothes for newborns to eight-year-olds, gift boxes, and play-and-shop visits with a play corner.",
  where: "Shop 6, ground floor, Velachery Main Road. Pram-friendly entrance.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "topic", label: "What can we help with?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? "Play-and-shop visits", half: true },
  { name: "date", label: "Preferred day", type: "date" as const, half: true },
  { name: "notes", label: "Child's age or size, or a gift message (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a play-and-shop visit"
    sub="Bring the little ones: there's a play corner while you browse, and a quiet hour with no music on weekday mornings. Visits are free."
    fields={fields(preset)}
    submit="Send"
    success="Thank you. We'll confirm on WhatsApp."
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span className="opacity-70">{s.age}</span> }));
const sizeTable = <k.Table head={["Size", "Child's height"]} rows={sizes.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Children's clothing · Velachery, Chennai"
        title="Soft clothes for little ones, newborn to eight."
        text="Organic cotton onesies, rompers, dresses and play clothes, made in Tiruppur with nickel-free snaps and tag-free necklines. Gift boxes from ₹2,499."
        photo={p.hero}
        photo2={p.gallery[2]}
        actions={<><k.Btn href={to.services}>Browse the shop</k.Btn><k.Btn href={k.ctaHref} kind="outline">Book a visit</k.Btn></>}
        note={<><span>Open every day</span><span>Free size exchanges</span><span>Same-day delivery in Chennai</span></>}
      />
      <k.Section>
        <k.H2 sub="Choose by height, not age. Between sizes? Size up." more={["Shop & visits", to.services]}>Shop by age</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Our promise</k.H2><div className="mt-6"><k.Ticks items={pledge.map(([a]) => a)} cols /></div></div>
          <div><k.H2>Size guide</k.H2><div className="mt-6">{sizeTable}</div></div>
        </div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 center>From parents</k.H2>
        <div className="mt-10"><k.Reviews items={words} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Petite Pastel" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>Clothes we&apos;d want for our own children</k.H2>
          <k.Prose className="mt-5">
            <p>Petite Pastel started with a simple wish: baby clothes that are soft, safe and easy to put on at 3 a.m. Everything is knitted and stitched in Tiruppur from organic cotton, with azo-free dyes.</p>
            <p>Our shop on Velachery Main Road has a play corner, a changing table and a quiet hour every weekday morning, so shopping with little ones is a little easier.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["0–8 y", "Sizes"], ["Organic", "Cotton"], ["7 days", "Free size exchanges"], ["Every day", "Open 10:30 am – 9 pm"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.Gallery photos={[p.gallery[1], p.gallery[3], p.gallery[4]]} />
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Shop & visits" crumb={[["Shop & visits"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">Clothes from newborn to eight years, gift boxes and free play-and-shop visits.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Gift boxes" items={(services.find((s) => s.slug === "gift-boxes")?.items ?? []).map((x) => { const [n, pr] = x.split(" · "); return [n, "Wrapped by hand, with your card", pr]; })} note={info.deposit} />
          <div><k.H3>Size guide</k.H3><div className="mt-4">{sizeTable}</div></div>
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
      <k.Banner title={s.name} crumb={[["Shop & visits", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.age}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Ask us" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{slug === "gift-boxes" ? "Boxes" : "What you'll find"}</k.H3><div className="mt-4"><k.Ticks items={s.items} cols /></div></div>
        {slug !== "gift-boxes" && slug !== "play-and-shop" && <div className="mt-12"><k.H3>Size guide</k.H3><div className="mt-4">{sizeTable}</div></div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`pp-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Also at Petite Pastel</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards note="Open every day. Weekday mornings from 10:30 to 11:30 are a quiet hour with no music." /></k.Section>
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
