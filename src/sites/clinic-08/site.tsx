import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* OrthoMove Physio, the website: a sports physiotherapy clinic in Indiranagar, Bengaluru. Light grey and black with an olive accent, Barlow Condensed headings, a sports-clinic layout: rates, the method, injuries and an assessment form. */

const k = realSite({
  to, info, links,
  name: "OrthoMove",
  sub: "Sports physiotherapy · Indiranagar",
  cta: "Book an assessment",
  head: "font-barlow-condensed uppercase",
  colors: { ac: "#3f6212", acDark: "#2f4a0d", ink: "#151515", bg: "#f5f6f2", soft: "#e7ebdf", dark: "#151515" },
  radius: "4px",
  button: "4px",
  header: "dark",
  top: "Mon – Sat 7 am – 9 pm · Sun 8 am – 1 pm · No referral needed",
  whatsapp: true,
  about: "A sports physiotherapy clinic in Indiranagar, Bengaluru, for athletes, runners and weekend players: assessment, rehab and return-to-sport testing.",
  where: "100 Feet Road, Indiranagar, Bengaluru.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "injury", label: "Injury area", type: "select" as const, options: ["ACL & knee", "Back & neck", "Shoulder", "Sports rehab", "Ankle / foot", "Other"], defaultValue: (["ACL & knee", "Back & neck", "Shoulder", "Sports rehab", "Ankle / foot", "Other"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "notes", label: "Sport and what happened (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book an assessment"}
    sub={"60 minutes, ₹1,200, including strength testing and a written plan."}
    fields={fields(preset)}
    submit={"Get me moving"}
    success={"Locked in. Wear shorts and trainers. Confirmation is on its way by SMS."}
    side={<div className="mt-6 rounded-[4px] bg-white p-5"><p className="font-semibold">{"What to wear"}</p><p className="mt-1 opacity-75">{"Shorts and a T-shirt so we can see the injured area, and trainers for rehab."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Session rates"} items={[["Assessment", "60 min · strength testing and a written plan", "₹1,200"], ["Treatment session", "45 min · manual therapy and guided rehab", "₹900"], ["Sports rehab pack", "10 sessions · return-to-sport testing included", "₹8,000"]]} note={"The rehab pack is valid for 3 months."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Sports physiotherapy · Indiranagar"} title={"Back in the game, with numbers to prove it."} text={"Physio for athletes, runners and weekend footballers. We measure your strength, not just your pain, and test you before you go back."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="light">{"Book an assessment"}</k.Btn><k.Btn href={k.tel} kind="ghost" external>{"Call the clinic"}</k.Btn></>} />
      <k.Strip items={[["₹1,200", "60-minute assessment"], ["₹900", "45-minute session"], ["No referral", "Needed"], ["7 am", "First session"]]} />
      <k.Section tone="white"><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"The method"}</k.H3><div className="mt-4"><k.Steps items={[["Week 0 · Assess", "Strength and range-of-motion testing, so every goal has a number."], ["Weeks 1–3 · Calm it down", "Manual therapy, needling and load management to settle pain."], ["Weeks 4–8 · Build it up", "Progressive strength in our gym, with a physio on the floor."], ["Week 9+ · Return to play", "Sport-specific drills and a pass/fail test before you go back."]]} /></div></div></div></k.Section>
      <k.Section><k.H2 more={["Treatment & rates", to.services]}>{"What we fix"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="white"><k.H2>{"Your physios"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Shruti Menon (PT)", role: "BPT, MPT (Sports) · knee & ACL rehab", photo: p.team[0] }, { name: "Dr. Rohit Gowda (PT)", role: "BPT, MPT (Musculoskeletal) · back & shoulder", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From athletes"}</k.H2><div className="mt-10"><k.Reviews items={[["Tore my ACL in March. Played the state final in October. They tested my quads every two weeks.", "Aditya S., footballer"], ["Finally understood why my back kept going. Six sessions and I'm running again.", "Megha, half-marathoner"], ["The gym sessions were tough but I trusted the numbers.", "Rohan, badminton"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About OrthoMove"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>{"We measure, then we treat"}</k.H2>
          <k.Prose className="mt-5"><p>{"OrthoMove is a sports physiotherapy clinic in Indiranagar with its own rehab gym. We see footballers, runners, cricketers, badminton players and people who simply want to move without pain."}</p><p>{"Every plan starts with a 60-minute assessment and strength testing, and every return to sport ends with a pass/fail test, so you go back when the numbers say you're ready."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["60 min", "First assessment"], ["4", "Stages in the method"], ["7 days", "Open a week"], ["1", "Rehab gym on site"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Your physios"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Shruti Menon (PT)", role: "BPT, MPT (Sports) · knee & ACL rehab", photo: p.team[0] }, { name: "Dr. Rohit Gowda (PT)", role: "BPT, MPT (Musculoskeletal) · back & shoulder", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Treatment & rates"} crumb={[["Treatment & rates"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">{"ACL and knee rehab, back and neck pain, shoulder injuries and return-to-sport rehab."}</p></k.Banner>
      <k.Section><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Treatment & rates", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book an assessment"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"The method"}</k.H3><div className="mt-4"><k.Steps items={[["Week 0 · Assess", "Strength and range-of-motion testing, so every goal has a number."], ["Weeks 1–3 · Calm it down", "Manual therapy, needling and load management to settle pain."], ["Weeks 4–8 · Build it up", "Progressive strength in our gym, with a physio on the floor."], ["Week 9+ · Return to play", "Sport-specific drills and a pass/fail test before you go back."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`om-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other injuries"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"Open Monday to Saturday 7 am – 9 pm and Sunday 8 am – 1 pm. Wear shorts and trainers to your assessment."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.cta} />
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
