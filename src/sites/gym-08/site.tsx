import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, prices, services, team, to, type Service } from "./data";

/* Velocity Spin, the website: an indoor cycling studio in Lower Parel, Mumbai.
   Light grey and indigo with a dark header, Unbounded + Figtree, a boutique-studio layout with rides and prices. */

const k = realSite({
  to, info, links,
  name: "Velocity Spin",
  sub: "Indoor cycling · Lower Parel",
  cta: "Book a free ride",
  head: "font-unbounded font-semibold",
  colors: { ac: "#4f46e5", acDark: "#3f37c9", ink: "#141217", bg: "#f6f6f8", soft: "#ebeafb", dark: "#141217" },
  radius: "12px",
  button: "999px",
  header: "dark",
  top: "Your first ride is free · Shoes and towels included",
  whatsapp: true,
  about: "An indoor cycling studio on Senapati Bapat Marg, Lower Parel. 30 to 50-minute rides to music, with clip-in shoes, towels and showers included.",
  where: "Senapati Bapat Marg, Lower Parel. Four showers in each changing room.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "ride", label: "Ride", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? "First Ride", half: true },
  { name: "date", label: "Day", type: "date" as const, half: true },
  { name: "shoe", label: "Shoe size (optional)", type: "text" as const, half: true },
  { name: "row", label: "Where would you like to ride?", type: "select" as const, options: ["Anywhere", "Front row", "Back row"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a ride"
    sub="Your first ride is free. Pick a ride and a day and we'll confirm your bike on WhatsApp."
    fields={fields(preset)}
    submit="Book my bike"
    success="Your bike is booked. We'll confirm on WhatsApp."
    side={<div className="mt-6 rounded-[12px] bg-white p-5"><p className="font-semibold">Cancellation</p><p className="mt-1 opacity-75">Cancel at least 4 hours before to get your ride back.</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: `Plays ${t.s}`, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>{s.mins} min <span className="opacity-60">· {s.side}</span></span> }));
const priceList = <k.PriceList items={prices.map(([a, b, c]) => [a, c, b])} note={info.deposit} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Indoor cycling · Lower Parel, Mumbai"
        title="Ride to the music. Your first ride is free."
        text="Rhythm rides, climbs, power intervals and theme nights in a low-lit studio. You control the resistance; the instructor and the playlist do the rest."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a free ride</k.Btn><k.Btn href={k.wa} kind="light" external>WhatsApp us</k.Btn></>}
      />
      <k.Strip items={[["Single ride ₹950", "Any ride"], ["10 rides ₹8,000", "Valid 90 days"], ["Unlimited ₹9,500", "A month"]]} />
      <k.Section>
        <k.H2 sub="Every ride is 30 to 50 minutes." more={["Rides & prices", to.services]}>Rides</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.about}>
          <k.H2>First time on a spin bike?</k.H2>
          <k.Prose className="mt-4"><p>Book the free 30-minute First Ride. An instructor sets up your bike, shows you how to clip in and how the resistance works, then takes you through an easy ride.</p></k.Prose>
          <div className="mt-6"><k.Ticks items={["Clip-in shoes in every size, free", "Towels, showers and toiletries", "Pick your bike when you book", "Ride at your own pace, always"]} /></div>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Prices</k.H2><div className="mt-6">{priceList}</div></div>
          <div><k.H2>Instructors</k.H2><div className="mt-6"><k.Team items={people.filter((x) => x.photo)} /></div></div>
        </div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Velocity" crumb={[["About us"]]} photo={p.gallery[3]} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>A ride that feels like a night out</k.H2>
          <k.Prose className="mt-5">
            <p>Velocity Spin is one room of bikes, a sound system and coloured lights in Lower Parel. Each instructor builds their own playlists, from pop and house to rock climbs and Bollywood theme nights.</p>
            <p>You never have to keep up with anyone. The resistance knob is yours, and every instructor calls out easier options. Shoes, towels and showers are included in every ride.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["5", "Ride formats"], ["30–50 min", "Ride length"], ["Free", "First ride"], ["7 days", "Rides every day"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Instructors</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Rides & prices" crumb={[["Rides & prices"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">Single rides, ride packs or unlimited. Your first ride is free.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H3>Prices</k.H3><div className="mt-4">{priceList}</div></div>
          <k.PriceList title="Rides" items={services.map((s) => [s.name, `${s.side} · ${s.bpm}`, `${s.mins} min`])} />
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
      <k.Banner title={s.name} crumb={[["Rides & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.mins} minutes · {s.side}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Single ride" price={s.slug === "first-ride" ? "Free" : "₹950"} lines={[`${s.mins} minutes`, s.bpm, "Shoes and towel included"]} button="Book this ride" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>How the ride goes</k.H3><div className="mt-4"><k.Table head={["Track", "Music", "Tempo"]} rows={s.tracks.map(([a, b, c]) => [<b key="a" className="font-semibold">{a}</b>, b, `${c} BPM`])} min="min-w-[420px]" /></div></div>
        <div className="mt-12"><k.H3>Good for</k.H3><div className="mt-4"><k.Ticks items={s.for} cols /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`vs-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other rides</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note="Arrive 15 minutes early for your first ride so we can set up your bike." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.cardio} />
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
