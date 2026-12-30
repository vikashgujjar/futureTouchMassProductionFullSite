import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Grandmaster Chess Club, the website: a chess club in Chennai. Ivory and charcoal, Cinzel headings, a classic club layout: programmes by rating with fees, tournaments, coaches and a free assessment form. */

const k = realSite({
  to, info, links,
  name: "Grandmaster",
  sub: "Chess Club · Mylapore, Chennai · Est. 1988",
  cta: "Book an assessment",
  head: "font-cinzel",
  colors: { ac: "#1f2937", acDark: "#111827", ink: "#111111", bg: "#fafaf7", soft: "#ecebe4", dark: "#111111" },
  radius: "4px",
  button: "4px",
  header: "center",
  top: "Coaching from first moves to rated tournament play · Est. 1988 · Free assessment game",
  whatsapp: true,
  about: "Structured chess coaching in Mylapore, Chennai, since 1988: programmes by rating from beginners to title aspirants, a 40-board club hall and rated games every week.",
  where: "Luz Church Road, Mylapore, Chennai.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "player", label: "Player's name", type: "text" as const, half: true },
  { name: "rating", label: "Rating", type: "select" as const, options: ["New to chess", "Unrated, know the rules", "800 – 1400", "1400 – 1900", "1900+"], half: true },
  { name: "programme", label: "Programme", type: "select" as const, options: ["Pawn", "Knight", "Rook", "King"], defaultValue: (["Pawn", "Knight", "Rook", "King"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "mode", label: "Assessment", type: "select" as const, options: ["At the club", "Online"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a free assessment game"}
    sub={"A 30-minute game with a coach, followed by a written assessment and a recommended programme."}
    fields={fields(preset)}
    submit={"Book my game"}
    success={"Game on. A coach will call to schedule your assessment."}
    side={<div className="mt-6 rounded-[4px] bg-white p-5"><p className="font-semibold">{"Online too"}</p><p className="mt-1 opacity-75">{"Assessments can also be played online."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Programmes by rating"} items={[["Pawn · beginners, ages 5+", "Rules, checkmates and opening principles", "₹2,800 / month"], ["Knight · rated 800 – 1400", "Tactics, endgames and first tournaments", "₹3,600 / month"], ["Rook · rated 1400 – 1900", "Opening repertoire and positional play", "₹4,800 / month"], ["King · rated 1900+", "Tournament preparation with a senior coach", "By selection"]]} note={"Two classes a week plus free entry to the Saturday rapid arena."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Chess coaching · Mylapore, Chennai · Est. 1988"} title={"Chess coaching from first moves to tournament play."} text={"Programmes by rating, a 40-board club hall and rated games every week. Start with a free assessment game with a coach."} photo={p.gallery[0]} photo2={p.team[2]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book an assessment"}</k.Btn><k.Btn href={to.services} kind="outline">{"Programmes & fees"}</k.Btn></>} note={"Free 30-minute assessment game"} />
      <k.Strip items={[["1988", "Established"], ["40", "Boards in the club hall"], ["Every Saturday", "Rapid arena"], ["Free", "Assessment game"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Programmes & fees", to.services]}>{"Programmes"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[3]}><k.H2>{"How coaching works"}</k.H2><div className="mt-6"><k.Ticks items={["Start with a free 30-minute assessment game", "A written assessment and recommended programme", "Two classes a week in groups by rating", "Game reviews with a coach", "Move up a programme when your rating does"]} /></div></k.Split></k.Section>
      <k.Section><div><k.H3>{"Tournaments & events"}</k.H3><div className="mt-4"><k.Table head={["When", "Event", "Details"]} rows={[[<b key="t0" className="font-semibold">{"Every Saturday"}</b>, "Rapid arena", "Seven rounds, all ratings, internal ladder updated after each one"], [<b key="t1" className="font-semibold">{"Last Sunday of the month"}</b>, "Monthly rated tournament", "Rated, with prizes"], [<b key="t2" className="font-semibold">{"Every quarter"}</b>, "Simul vs the head coach", "One coach, 25 boards"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.H2>{"Coaches"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Revathi Sundar", role: "Head coach", photo: p.team[0] }, { name: "Karthik Raman", role: "Openings & tournament preparation", photo: p.team[1] }, { name: "Suresh Babu", role: "Junior programmes", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our members"}</k.H2><div className="mt-10"><k.Reviews items={[["My son went from learning the moves to his first rated tournament in a year.", "Parent of a Knight student"], ["The Saturday rapid arena is the best practice I've found in Chennai.", "Adult member"], ["Every game review taught me something new about my openings.", "Rook programme student"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About the club"} crumb={[["About us"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Teaching chess in Mylapore since 1988"}</k.H2>
          <k.Prose className="mt-5"><p>{"Grandmaster Chess Club has taught chess in Mylapore, Chennai, since 1988. Our 40-board club hall hosts classes on weekdays and a rapid arena every Saturday."}</p><p>{"Students join a programme by rating, from Pawn for complete beginners to King for strong tournament players. Every new student starts with a free assessment game and a written recommendation from a coach."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["1988", "Established"], ["40", "Boards"], ["4", "Programmes"], ["Weekly", "Rated games"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Coaches"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Revathi Sundar", role: "Head coach", photo: p.team[0] }, { name: "Karthik Raman", role: "Openings & tournament preparation", photo: p.team[1] }, { name: "Suresh Babu", role: "Junior programmes", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Programmes & fees"} crumb={[["Programmes & fees"]]} photo={p.gallery[4]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Four programmes by rating, from beginners to tournament players."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Tournaments & events"}</k.H3><div className="mt-4"><k.Table head={["When", "Event", "Details"]} rows={[[<b key="t0" className="font-semibold">{"Every Saturday"}</b>, "Rapid arena", "Seven rounds, all ratings, internal ladder updated after each one"], [<b key="t1" className="font-semibold">{"Last Sunday of the month"}</b>, "Monthly rated tournament", "Rated, with prizes"], [<b key="t2" className="font-semibold">{"Every quarter"}</b>, "Simul vs the head coach", "One coach, 25 boards"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Programmes & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book an assessment"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How coaching works"}</k.H3><div className="mt-4"><k.Ticks items={["Start with a free 30-minute assessment game", "A written assessment and recommended programme", "Two classes a week in groups by rating", "Game reviews with a coach", "Move up a programme when your rating does"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`gc-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other programmes"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[0]} />
      <k.Section><k.ContactCards note={"The club is open weekdays 4 – 9 pm, Saturday 3 – 8 pm and Sunday 10 am – 6 pm."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[5]} />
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
