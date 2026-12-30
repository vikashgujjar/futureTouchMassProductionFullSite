import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { collection, day, faq, info, links, p, services, to, type Service } from "./data";

/* Royal Wedding Cars, the website: vintage wedding cars in Jaipur since 1998.
   Warm ivory with deep burgundy, Playfair Display headings, a centred wedding-service layout:
   the collection, packages with prices, the wedding day by car and a date-check form. */

const k = realSite({
  to, info, links,
  name: "Royal Wedding Cars",
  sub: "Vintage wedding cars · Jaipur · since 1998",
  cta: "Check your date",
  head: "font-playfair",
  colors: { ac: "#7a1e33", acDark: "#5f1727", ink: "#2a1a1d", bg: "#fbf7f1", soft: "#f2e8dc", dark: "#2a1a1d" },
  radius: "10px",
  button: "999px",
  header: "center",
  top: "Wedding season dates book 6–9 months ahead · Enquiries 10 am – 7 pm",
  whatsapp: true,
  about: "Hand-restored vintage cars for weddings in Jaipur and across Rajasthan, with a uniformed chauffeur, ribbons and fresh florals.",
  where: "Garage in C-Scheme, Jaipur, by appointment.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "package", label: "Package", type: "select" as const, options: ["Shagun", "Maharaja", "Rajwada", "Not sure yet"], defaultValue: ["Shagun", "Maharaja", "Rajwada"].includes(preset ?? "") ? preset : "Not sure yet", half: true },
  { name: "date", label: "Wedding date", type: "date" as const, half: true },
  { name: "city", label: "City", type: "select" as const, options: ["Jaipur", "Udaipur", "Jodhpur", "Delhi NCR", "Other"], defaultValue: preset === "Weddings outside Jaipur" ? "Udaipur" : "Jaipur", half: true },
  { name: "cars", label: "Number of cars", type: "number" as const, half: true },
  { name: "notes", label: "Venue, colours or anything else (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Is your date available?"
    sub="Tell us the date and the venue. We'll check the cars and call you within a day."
    fields={fields(preset)}
    submit="Send enquiry"
    success="Congratulations! We'll check your date and call you within a day."
    side={<div className="mt-6 rounded-[10px] bg-white p-5"><p className="font-semibold">Holding a date</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const packages = <k.PriceList title="Ceremony packages" items={services.slice(0, 3).map((s) => [s.name, s.line, s.tag])} note="Prices include the chauffeur, fuel and décor in Jaipur. Transit to other cities is charged at cost." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Est. 1998 · Jaipur"
        title="Vintage cars for the day you'll always remember."
        text="Hand-restored classics, a uniformed chauffeur, ribbons and fresh florals, from the baraat to the vidaai."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref} kind="light">Check your date</k.Btn><k.Btn href={k.wa} kind="ghost" external>WhatsApp us</k.Btn></>}
      />
      <k.Strip items={[["Since 1998", "Weddings in Jaipur"], ["From ₹35,000", "One car, four hours"], ["Backup car", "Follows every convoy"], ["Fresh florals", "Matched to your palette"]]} />
      <k.Section>
        <k.H2 center>The collection</k.H2>
        <div className="mt-10"><k.Cards items={collection.map(([n, c, d, ph]) => ({ title: n, text: d, photo: ph, meta: c }))} cols={4} aspect="aspect-[4/5]" /></div>
      </k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          {packages}
          <div><k.H3>Your wedding day, by car</k.H3><div className="mt-4"><k.Steps items={day} /></div></div>
        </div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 center>With love, from our couples</k.H2>
        <div className="mt-10"><k.Reviews items={[["The vintage convertible was the talk of the wedding. Our chauffeur even helped with my lehenga.", "Ishita & Varun"], ["Flowers matched our mandap perfectly, and the car arrived 20 minutes early.", "Neha & Kabir"], ["They brought three cars to Udaipur on a covered truck. Not a scratch.", "Riya & Arjun"]]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About us" crumb={[["About us"]]} photo={p.gallery[5]} />
      <k.Section>
        <k.Split photo={p.gallery[2]}>
          <k.H2>A family garage of wedding classics</k.H2>
          <k.Prose className="mt-5">
            <p>Royal Wedding Cars has been driving couples to their weddings in Jaipur since 1998. We restore and look after every car in our own garage in C-Scheme, and our chauffeurs know the wedding venues of the Pink City by heart.</p>
            <p>A backup classic and a mechanic follow every convoy, so the only thing you need to think about on the day is each other.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["1998", "Year we started"], ["3", "Ceremony packages"], ["4", "Cities we travel to"], ["1 day", "Reply to every enquiry"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Your wedding coordinators</k.H2>
        <div className="mt-10"><k.Team items={[{ name: "Kavita Shekhawat", role: "Wedding coordinator", photo: p.team[0] }, { name: "Pallavi Joshi", role: "Décor & florals", photo: p.team[2] }]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Cars & packages" crumb={[["Cars & packages"]]} photo={p.tall}><p className="mt-4 max-w-xl text-lg text-white/85">Three ceremony packages, four classic cars, and weddings outside Jaipur.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {packages}
          <div><k.H3>The collection</k.H3><div className="mt-4"><k.Table head={["Car", "Colour & seats"]} rows={collection.map(([n, c]) => [<b key="n" className="font-semibold">{n}</b>, c])} /></div></div>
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
      <k.Banner title={s.name} crumb={[["Cars & packages", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Check your date" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>Your day, by car</k.H3><div className="mt-4"><k.Steps items={day} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`rw-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other packages</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="Enquiries 10 am – 7 pm every day. Garage visits in C-Scheme by appointment." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Before you book" crumb={[["FAQ"]]} photo={p.gallery[3]} />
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
