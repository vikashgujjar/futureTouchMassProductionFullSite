import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { barbers, faq, info, ledger, links, p, prices, reviews, services, to, type Service } from "./data";

/* The Barber Guild, the website: a family barbershop in Banjara Hills since 1987. Cream, deep green and barber red,
   Playfair Display + Work Sans, dark header. */

const k = realSite({
  to, info, links,
  name: "The Barber Guild",
  sub: "Barbers since 1987 · Banjara Hills",
  cta: "Book a chair",
  head: "font-playfair font-bold",
  colors: { ac: "#9b2c2c", acDark: "#7c2222", ink: "#1c1c1c", bg: "#faf8f4", soft: "#efe9df", dark: "#1c2a24" },
  radius: "4px",
  header: "dark",
  top: "Mon – Sat 9 am – 9 pm, Sun 10 am – 4 pm · Road No. 12, Banjara Hills",
  about: "A family barbershop run by three generations of the Khan family. Walk-ins always welcome.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Service", type: "select" as const, options: prices.map(([n]) => n), defaultValue: preset ?? prices[0][0], half: true },
  { name: "barber", label: "Barber", type: "select" as const, options: ["Next free chair", ...barbers.map((b) => b.name)], half: true },
  { name: "date", label: "Date", type: "date" as const, required: true, half: true },
  { name: "time", label: "Time", type: "time" as const, required: true, half: true },
];
const book = (preset?: string) => <k.Book title="Book a chair" sub="Walk-ins are always welcome. Booking skips the wait on weekends; we hold your chair for 10 minutes." fields={fields(preset)} submit="Book chair" success="Your chair is requested. We'll call to confirm." />;
const people = barbers.map((b, i) => ({ name: b.name, role: b.chair, text: b.bio, photo: p.team[i] }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.minutes} min</span></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Barbershop in Banjara Hills, Hyderabad"
        title="Haircuts and hot towel shaves since 1987."
        text="Three generations of barbers, three chairs, and a fresh blade for every shave. Walk in any time, or book to skip the wait."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a chair</k.Btn><k.Btn href={to.services} kind="ghost">Price list</k.Btn></>}
      />
      <k.Strip items={[["Walk-ins welcome", "Weekday waits under 15 minutes"], ["Cuts from ₹450", "Prices include GST"], ["Kids cut free on Sundays", "Under 10, with a parent's shave"]]} />
      <k.Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <k.H2 sub="Cash, card or UPI.">Price list</k.H2>
            <div className="mt-8"><k.PriceList items={prices.map(([n, pr]) => [n, undefined, pr])} /></div>
          </div>
          <k.Cards items={cards(services.slice(0, 4))} cols={2} aspect="aspect-[4/3]" />
        </div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Ask for a barber when you book.">Our barbers</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      <k.Section tone="dark"><k.H2 light center>What customers say</k.H2><div className="mt-10"><k.Reviews light items={reviews.map((r) => [r.q, r.n, r.s])} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About the Guild" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[3]}>
          <k.H2>Three generations, three chairs</k.H2>
          <k.Prose className="mt-5">
            <p>Rafiq Khan opened his first shop in Abids in 1987 with two chairs and a borrowed razor kit. In 1999 the shop moved to Road No. 12, Banjara Hills, where it still is today.</p>
            <p>His son Imran took the second chair in 2004 and added the hot towel shave. His grandson Zaid joined in 2024 with skin fades and online booking. Many customers now bring their own sons.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our history</k.H2>
        <div className="mt-8"><k.Table head={["Date", "What happened", "Price of a cut"]} rows={ledger.map(([d, x, , pr]) => [d, x, pr])} /></div>
      </k.Section>
      <k.Section><k.H2>Our barbers</k.H2><div className="mt-10"><k.Team items={people} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.gallery[0]} />
      <k.Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div><k.H2>Price list</k.H2><div className="mt-8"><k.PriceList items={prices.map(([n, pr]) => [n, undefined, pr])} note="Grey blending for beards ₹500. Simple designs in a fade ₹100 extra." /></div></div>
          <k.Cards items={cards(services)} cols={2} aspect="aspect-[4/3]" />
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
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.minutes} minutes</p></k.Banner>
      <k.WithAside aside={<k.Aside price={s.price} lines={[`${s.minutes} minutes`, "Walk-ins welcome"]} button="Book this" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.line}</p>
        <k.Prose className="mt-6"><p>{s.notes}</p></k.Prose>
        <div className="mt-12"><k.H3>Minute by minute</k.H3><div className="mt-4"><k.Table head={["Minutes", "Step", "What happens"]} rows={s.steps.map(([m, a, b]) => [m, a, b])} /></div></div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div><k.H3>What you get</k.H3><div className="mt-4"><k.Ticks items={s.get} /></div></div>
          <div><k.H3>At home</k.H3><div className="mt-4"><k.Ticks items={s.home} /></div></div>
        </div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`bg-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="soft"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug).slice(0, 3))} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.cta} />
      <k.Section><k.ContactCards note="Walk-ins welcome during opening hours." /></k.Section>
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
