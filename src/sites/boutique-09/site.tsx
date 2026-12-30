import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, looks, p, receipt, seasons, services, to, type Service } from "./data";

/* Atelier Rue, the website: a French-style clothing boutique in Lane 6, Koregaon Park, Pune.
   Warm paper and navy with a brick accent, Instrument Serif headings, a simple boutique layout with prices and private styling. */

const k = realSite({
  to, info, links,
  name: "Atelier Rue",
  sub: "French-style clothing · Koregaon Park, Pune",
  cta: "Book private styling",
  head: "font-instrument-serif",
  colors: { ac: "#b4532a", acDark: "#904221", ink: "#1c2b4a", bg: "#fbf8f2", soft: "#f1ebdf", dark: "#18243e" },
  radius: "2px",
  button: "999px",
  header: "bar",
  top: "Free shipping across India over ₹5,000 · Free hems and sleeves on our pieces",
  whatsapp: true,
  about: "A small clothing boutique in Koregaon Park: French-style essentials, seasonal collections, menswear, free private styling and alterations in our upstairs workroom.",
  where: "Lane 6, Koregaon Park. The workroom is upstairs.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "topic", label: "What can we help with?", type: "select" as const, options: services.map((s) => s.en), defaultValue: preset ?? "Private styling", half: true },
  { name: "date", label: "Preferred weekday", type: "date" as const, half: true },
  { name: "notes", label: "Sizes, occasion or pieces you like (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book private styling"
    sub="One hour in the boutique before it opens, with a stylist and a coffee. Free with any purchase, and there's no charge if you don't buy."
    fields={fields(preset)}
    submit="Request a session"
    success="Merci. We'll confirm your session on WhatsApp."
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.en, kicker: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Lane 6, Koregaon Park, Pune"
        title="Simple, French-style clothes, made to last."
        text="A trench, a Breton stripe, a good white shirt: the essentials, cut in Pune, plus small seasonal collections and a short menswear line. Hems and sleeves are adjusted free."
        photo={p.hero}
        actions={<><k.Btn href={to.service("les-essentiels")} kind="light">Shop the essentials</k.Btn><k.Btn href={k.ctaHref} kind="ghost">Book private styling</k.Btn></>}
      />
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2 sub="Five pieces every wardrobe can start with.">The essentials</k.H2><div className="mt-6"><k.PriceList items={receipt.map(([n, d, pr]) => [n, d, pr])} note="Prices include GST." /></div></div>
          <div className="self-center"><k.Cards items={[{ title: "Les essentiels", text: "Always in stock. Only the colours change, occasionally.", photo: services[0].photo, href: to.service("les-essentiels") }]} cols={2} /></div>
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 more={["Shop & styling", to.services]}>Shop and services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(1, 4)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Four collections a year</k.H2>
        <div className="mt-8"><k.Table head={["Season", "Arrives", "What to expect"]} rows={seasons.map(([s, m, d]) => [<b key="s" className="font-semibold">{({ Printemps: "Spring", "Été": "Summer", Automne: "Autumn", Hiver: "Winter" } as Record<string, string>)[s] ?? s}</b>, ({ Mars: "March", Juin: "June", Septembre: "September", "Décembre": "December" } as Record<string, string>)[m] ?? m, d])} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Gallery photos={looks.slice(0, 4).map((l) => l[2])} />
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Atelier Rue" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>A small boutique with its own workroom</k.H2>
          <k.Prose className="mt-5">
            <p>Atelier Rue makes the kind of clothes you see on the streets of Paris: simple, well cut and made to be worn for years. Everything is designed and cut in Pune, and our ballerinas are made in Agra.</p>
            <p>Upstairs is the workroom that makes the clothes and adjusts them for you. Hems and sleeves are free on anything you buy here, usually within three days.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["4", "Collections a year"], ["3 days", "For free alterations"], ["Free", "Private styling with any purchase"], ["7 days", "Returns, unworn with tags"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.Gallery photos={[p.gallery[0], p.gallery[2], p.tall]} />
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Shop & styling" crumb={[["Shop & styling"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">The essentials, the current collection, menswear, private styling and alterations.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="The essentials" items={receipt.map(([n, d, pr]) => [n, d, pr])} note={info.deposit} />
          <div><k.H3>With every purchase</k.H3><div className="mt-4"><k.Ticks items={["Free hems and sleeve adjustments", "Free shipping across India over ₹5,000", "Returns within 7 days, unworn with tags", "Reusable garment bag", "Free private styling session"]} /></div></div>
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
      <k.Banner title={s.en} crumb={[["Shop & styling", to.services], [s.en]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Book private styling" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        {slug === "les-essentiels" && <div className="mt-10"><k.H3>The five pieces</k.H3><div className="mt-4"><k.PriceList items={receipt.map(([n, d, pr]) => [n, d, pr])} /></div></div>}
        <div className="mt-12"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ar-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Also at Atelier Rue</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.en)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[2]} />
      <k.Section><k.ContactCards note="Open Tuesday to Sunday, 11 am – 8 pm. Private styling on weekday mornings before we open." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[0]} />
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
  services: services.map(({ slug, en }) => ({ slug, name: en })),
};
export default site;
