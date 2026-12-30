import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { etiquette, faq, info, links, p, services, team, tiers, to, type Service } from "./data";

/* Summit Fitness Club, the website: a members' fitness and spa club in Jubilee Hills, Hyderabad.
   Ivory and deep green, Cormorant + Manrope, a quiet private-club layout with facilities, membership and a tour form. */

const k = realSite({
  to, info, links,
  name: "Summit Fitness Club",
  sub: "Members' club · Jubilee Hills",
  cta: "Arrange a tour",
  head: "font-cormorant font-semibold",
  colors: { ac: "#2f4f43", acDark: "#223a31", ink: "#1c1a17", bg: "#f7f4ee", soft: "#ece6da", dark: "#1b2420" },
  radius: "4px",
  button: "2px",
  header: "center",
  top: "Membership by application · Tours daily, by appointment",
  about: "A private fitness and spa club on Road No. 45, Jubilee Hills: training floor, saline pool, hydro spa, studios, courts and a members' lounge.",
  where: "Road No. 45, Jubilee Hills. Valet parking for members and guests.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "tier", label: "Membership", type: "select" as const, options: tiers.map((t) => t.n), half: true },
  { name: "interest", label: "Main interest", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Preferred tour date", type: "date" as const, half: true },
  { name: "time", label: "Preferred time", type: "select" as const, options: ["Morning", "Afternoon", "Evening"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title="Arrange a tour"
    sub="A membership director will show you around the club and answer your questions. Tours take about 45 minutes."
    fields={fields(preset)}
    submit="Request a tour"
    success="Thank you. A membership director will call to arrange your tour."
    side={<div className="mt-6 border-t border-[#1c1a17]/15 pt-5"><p className="font-semibold">Membership office</p><a href={k.tel} className="mt-1 block text-2xl text-[#2f4f43]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Membership is subject to committee approval</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line.replace(" Never a queue.", ""), photo: s.photo, href: to.service(s.slug), meta: <span className="opacity-70">{s.hours}</span> }));
const tierList = <k.PriceList items={tiers.map((t) => [t.n, t.f.join(" · "), `${t.pr} a year`])} note="One-time joining fee ₹1.5 L. Annual subscription paid in advance." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Members' fitness & spa club · Jubilee Hills"
        title="A private club for training, swimming and rest."
        text="A two-level training floor, a saline pool, a hydro spa and hammam, studios, courts and a members' dining room, on Road No. 45, Jubilee Hills."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Arrange a tour</k.Btn><k.Btn href={k.tel} kind="light">Call {info.phone}</k.Btn></>}
      />
      <k.Strip items={[["Gym & pool 5:30 am – 11 pm", "Every day"], ["Spa & hammam", "Tue – Sun, 8 am – 9 pm"], ["Personal training", "4–8 sessions a year included"]]} />
      <k.Section>
        <k.H2 sub="All facilities are included in every membership." more={["Facilities & membership", to.services]}>The club</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.gallery[4]}>
          <k.H2>Membership</k.H2>
          <k.Prose className="mt-4"><p>Summit is a members&apos; club. Membership is an annual subscription, by application, and every tier includes full access to the club, spa and pool.</p></k.Prose>
          <div className="mt-6">{tierList}</div>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Club etiquette</k.H2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{etiquette.map(([h, x]) => <div key={h} className="rounded-[4px] bg-white p-6"><p className="font-cormorant text-2xl font-semibold">{h}</p><p className="mt-2 text-sm opacity-75">{x}</p></div>)}</div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About the club" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>Space, quiet and time to recover</k.H2>
          <k.Prose className="mt-5">
            <p>Summit was designed for members who want a well-equipped gym without the crowds, and a place to recover afterwards. The training floor runs across two levels, with four private PT studios, and the spa, pool and lounge are a short walk away.</p>
            <p>Every member has a fitness and body-composition assessment on joining and once a year, and personal-training sessions are included in every membership.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["10,000 sq ft", "Training floor"], ["4", "Private PT studios"], ["5:30 am", "Doors open daily"], ["Annual", "Fitness assessment"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Training team</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Facilities & membership" crumb={[["Facilities & membership"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Every facility is included in every membership. Extra personal training is ₹2,500 a session.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H3>Membership</k.H3><div className="mt-4">{tierList}</div></div>
          <k.PriceList title="Opening hours" items={services.map((s) => [s.name, undefined, s.hours])} note={info.deposit} />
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
      <k.Banner title={s.name} crumb={[["Facilities & membership", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.hours}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Membership from" price="₹3.6 L / year" lines={[`Open ${s.hours}`, "Included in every tier", "By application"]} button="Arrange a tour" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.Table head={["", "Details"]} rows={s.details.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div>
        <div className="mt-12"><k.H3>Through the day</k.H3><div className="mt-4"><k.Table head={["Time", ""]} rows={s.day.map(([a, b]) => [<b key="a" className="font-semibold whitespace-nowrap">{a}</b>, b])} min="min-w-[320px]" /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`sf-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Elsewhere in the club</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards note="Tours are by appointment so a membership director can show you around." /></k.Section>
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
