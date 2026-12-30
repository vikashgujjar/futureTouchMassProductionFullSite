import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, founder, info, links, p, services, to, type Service } from "./data";

/* Noor Couture, the website: a couture atelier in Lodhi Colony Market, New Delhi.
   Ivory and deep wine, Fraunces headings, a calm appointment-led layout with starting prices and timelines. */

const k = realSite({
  to, info, links,
  name: "Noor Couture",
  sub: "Couture atelier · Lodhi Colony, New Delhi",
  cta: "Book a consultation",
  head: "font-fraunces",
  colors: { ac: "#7a2333", acDark: "#5e1a27", ink: "#211b18", bg: "#faf7f1", soft: "#f1e9dc", dark: "#241a18" },
  radius: "6px",
  button: "4px",
  header: "center",
  top: "Your first consultation is complimentary · Home fittings across Delhi NCR",
  whatsapp: true,
  about: "A couture atelier in Lodhi Colony Market: bridal lehengas, evening wear, festive anarkalis and trousseau, made to measure over two or three fittings.",
  where: "18 Lodhi Colony Market. Parking in the market lot.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "What are you looking for?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Event or wedding date", type: "date" as const, half: true },
  { name: "notes", label: "Tell us a little about what you have in mind (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a consultation"
    sub="Two unhurried hours at the atelier with our designer. Your first consultation is complimentary, with no obligation to order."
    fields={fields(preset)}
    submit="Request an appointment"
    success="Thank you. We'll call to confirm your appointment."
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">How payment works</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <><b className="font-semibold">{s.from}</b><span className="opacity-60"> · {s.weeks}</span></> }));
const priceRows = services.map((s): [string, string, string] => [s.name, s.weeks, s.from.replace("From ", "from ")]);
const visit: [string, string][] = [
  ["Consultation", "Two hours with our designer. Bring references, heirlooms and your dates."],
  ["Sketch and fabric", "We sketch your piece and choose fabric and embroidery together."],
  ["Fittings", "Two or three fittings at the atelier, or at home in Delhi NCR."],
  ["Collection", "Final pressing and packing, or insured shipping abroad."],
];

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Couture atelier · Lodhi Colony Market, New Delhi"
        title="Bridal and occasion wear, made to measure."
        text="Hand-embroidered lehengas, evening gowns and festive anarkalis, cut for you over two or three fittings. Visits are by appointment, and your first consultation is free."
        photo={p.hero}
        photo2={p.s.bridal}
        actions={<><k.Btn href={k.ctaHref}>Book a consultation</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp us</k.Btn></>}
        note={<><span>Bridal from ₹4,50,000</span><span>Evening from ₹1,40,000</span><span>Tue – Sun, 11 am – 7 pm</span></>}
      />
      <k.Section>
        <k.H2 sub="Starting prices and how long each takes. Every piece is quoted after your consultation." more={["Services & prices", to.services]}>What we make</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>How an order works</k.H2>
        <div className="mt-8"><k.Steps items={visit} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={founder.photo}>
          <k.H2>Meet {founder.n.split(" ")[0]}</k.H2>
          <k.Prose className="mt-5">
            <p>{founder.n} opened the atelier in Lodhi Colony Market to make clothes the slow way: a sketch, a muslin toile, and fittings until it is right. Every piece is embroidered by hand by our karigars upstairs.</p>
            <p>Most brides come to us twelve to sixteen weeks before the wedding. For simpler pieces, six to eight weeks is often possible; just ask.</p>
          </k.Prose>
          <div className="mt-6"><k.Btn href={to.about} kind="outline">About the atelier</k.Btn></div>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Gallery photos={[p.gallery[0], p.gallery[1], p.gallery[2], p.gallery[3]]} />
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About the atelier" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={founder.photo}>
          <k.H2>Made slowly, by hand</k.H2>
          <k.Prose className="mt-5">
            <p>{founder.n}, our {founder.r.toLowerCase()}, started Noor Couture with a small team of karigars and one rule: nothing leaves the atelier until it fits perfectly.</p>
            <p>Each piece begins with a conversation over tea, then a sketch and a toile in muslin. Embroidery, zardozi and beading are done by hand in our workroom, and we fit you two or three times along the way.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["2–3", "Fittings for every piece"], ["12–16 wks", "For bridal couture"], ["Free", "First consultation"], ["NCR", "Home fittings"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>The atelier</k.H2>
        <div className="mt-8"><k.Gallery photos={[p.gallery[4], p.gallery[5], p.tall]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Starting prices and timelines. Your exact price depends on fabric and embroidery.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Starting prices" items={priceRows} note={info.deposit} />
          <div><k.H3>Included with every piece</k.H3><div className="mt-4"><k.Ticks items={["Complimentary first consultation", "A sketch and fabric samples", "Two or three fittings", "One free alteration within 30 days", "Home fittings in Delhi NCR, by appointment"]} /></div></div>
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
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.from} · {s.weeks}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Price" price={s.from} lines={[s.weeks, "Free first consultation", "50% advance before cutting"]} button="Book a consultation" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Fabrics we often use</k.H3><div className="mt-4"><k.Table head={["Fabric", "Colour"]} rows={s.fabrics.map(([f, c, hex]) => [<b key="f" className="font-semibold">{f}</b>, <span key="c" className="inline-flex items-center gap-2"><span className="size-4 rounded-full border border-black/10" style={{ background: hex }} />{c}</span>])} /></div></div>
        <div className="mt-12"><k.H3>How it works</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`nc-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="Visits are by appointment so we can give you our full attention. Home fittings across Delhi NCR." /></k.Section>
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
