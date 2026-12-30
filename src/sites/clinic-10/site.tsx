import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* MindSpace Therapy, the website: a therapy practice in Aundh, Pune. Soft lavender-grey and sage, Newsreader headings, a calm centred layout: what we help with, fees, what a first session feels like and a gentle contact form. */

const k = realSite({
  to, info, links,
  name: "MindSpace",
  sub: "Therapy studio · Aundh, Pune",
  cta: "Book a first session",
  head: "font-newsreader",
  colors: { ac: "#5f7f58", acDark: "#4b6645", ink: "#2d2838", bg: "#f6f4f9", soft: "#ebe6f2", dark: "#2d2838" },
  radius: "20px",
  button: "999px",
  header: "center",
  top: "In crisis? Call Tele-MANAS 14416 (24 × 7, free) or 112 in an emergency",
  whatsapp: true,
  about: "Individual and couples therapy with licensed clinical psychologists in Aundh, Pune, or online, in English, Hindi and Marathi.",
  where: "A quiet studio on ITI Road, Aundh, Pune. Sessions also online.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "type", label: "Session type", type: "select" as const, options: ["Individual therapy", "Couples therapy", "Online therapy", "Not sure"], defaultValue: (["Individual therapy", "Couples therapy", "Online therapy", "Not sure"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "format", label: "Preferred format", type: "select" as const, options: ["In person, Aundh", "Online", "Either is fine"], half: true },
  { name: "language", label: "Language", type: "select" as const, options: ["English", "Hindi", "Marathi"], half: true },
  { name: "notes", label: "Anything you'd like us to know (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Reach out, whenever you're ready"}
    sub={"Share only what feels comfortable. We reply within one working day."}
    fields={fields(preset)}
    submit={"Send gently"}
    success={"Thank you for reaching out. That took courage. We'll be in touch within one working day."}
    side={<div className="mt-6 rounded-[20px] bg-white p-5"><p className="font-semibold">{"Confidential"}</p><p className="mt-1 opacity-75">{"What you write here is read only by our intake therapist."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Fees"} items={[["Individual session", "50 minutes", "₹2,200"], ["Couples session", "75 minutes", "₹3,400"], ["Online session", "50 minutes, encrypted video", "₹2,000"], ["Sliding scale", "Students and NGO staff", "From ₹900"]]} note={"The first 15-minute call is free. Please give 24 hours' notice to move a session."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Therapy in Aundh, Pune · and online"} title={"A place to put things down."} text={"Individual and couples therapy with licensed clinical psychologists, in our studio or online, in English, Hindi and Marathi."} photo={p.gallery[3]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a first session"}</k.Btn><k.Btn href={k.wa} kind="outline" external>{"WhatsApp us"}</k.Btn></>} note={"Start with a free 15-minute call"} />
      <k.Strip items={[["Free", "15-minute first call"], ["₹2,200", "Individual session"], ["3 languages", "English, Hindi, Marathi"], ["Online", "Or in our studio"]]} />
      <k.Section tone="soft"><k.Split photo={p.gallery[1]}><k.H2>{"You don't need a reason that feels big enough"}</k.H2><div className="mt-6"><k.Ticks items={["Anxiety and overthinking", "Low mood and depression", "Relationships and couples", "Grief and loss", "Burnout and work stress", "Life transitions"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"How it works"}</k.H2><div className="mt-10"><k.Steps items={[["A free 15-minute call", "Tell us a little about what's going on, and we'll match you with the therapist who fits best."], ["Your first session", "Fifty minutes, at your pace. You don't have to know where to begin."], ["Ongoing, confidential", "Usually weekly to begin with. Everything stays between you and your therapist."]]} /></div></k.Section>
      <k.Section tone="white"><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"How it works"}</k.H3><div className="mt-4"><k.Steps items={[["A free 15-minute call", "Tell us a little about what's going on, and we'll match you with the therapist who fits best."], ["Your first session", "Fifty minutes, at your pace. You don't have to know where to begin."], ["Ongoing, confidential", "Usually weekly to begin with. Everything stays between you and your therapist."]]} /></div></div></div></k.Section>
      <k.Section><k.H2 more={["Therapy & fees", to.services]}>{"Ways to work with us"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"In clients' words"}</k.H2><div className="mt-10"><k.Reviews items={[["I didn't know where to start. I didn't have to.", "Client, 29"], ["Online sessions made it possible to keep going after I moved cities.", "Client, 34"], ["We learned to argue less and listen more.", "Couple, together 11 years"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About MindSpace"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Soft light, no clinic smell"}</k.H2>
          <k.Prose className="mt-5"><p>{"MindSpace is a small therapy practice in Aundh with licensed clinical psychologists who work with individuals and couples. Our studio feels more like a living room than a clinic, and many clients start online and visit when they're ready."}</p><p>{"We match you with a therapist after a free call, and if the fit isn't right, we'll help you switch, with no awkwardness and no extra cost."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["50 min", "Each session"], ["3", "Languages"], ["Free", "First call"], ["1 day", "Reply time"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.about, p.gallery[0], p.gallery[5]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Therapy & fees"} crumb={[["Therapy & fees"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Individual therapy, couples therapy and online sessions."}</p></k.Banner>
      <k.Section><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Therapy & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a first session"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How it works"}</k.H3><div className="mt-4"><k.Steps items={[["A free 15-minute call", "Tell us a little about what's going on, and we'll match you with the therapist who fits best."], ["Your first session", "Fifty minutes, at your pace. You don't have to know where to begin."], ["Ongoing, confidential", "Usually weekly to begin with. Everything stays between you and your therapist."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ms-${s.slug}`} items={s.faq} /></div></div>
        <div className="mt-12 rounded-[var(--r)] bg-[var(--soft)] p-5 text-sm"><p className="font-semibold">{"This is not a crisis service"}</p><p className="mt-1 opacity-80">{"If you're in immediate danger, please call 112, or the Tele-MANAS helpline on 14416, available 24 × 7 and free."}</p></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other ways to work with us"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[0]} />
      <k.Section><k.ContactCards note={"We reply within one working day. MindSpace is not a crisis service: if you're in immediate danger, call 112 or Tele-MANAS on 14416."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Gentle answers"} crumb={[["FAQ"]]} photo={p.gallery[2]} />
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
