import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Heartline Cardiology, the website: an interventional cardiology practice in Chennai. Cool grey and navy with a cardiac-red accent, Newsreader headings, a specialist layout: credentials, procedures, warning signs and a consultation request. */

const k = realSite({
  to, info, links,
  name: "Heartline Cardiology",
  sub: "Interventional cardiology · Chennai",
  cta: "Request a consultation",
  head: "font-newsreader",
  colors: { ac: "#b91c1c", acDark: "#991616", ink: "#0f1c33", bg: "#f7f7f9", soft: "#eceef3", dark: "#0f1c33" },
  radius: "6px",
  button: "4px",
  header: "bar",
  top: "Chest pain now? Call 108 or our 24-hour cardiac line +91 44 2829 0000",
  whatsapp: false,
  about: "The cardiology practice of Dr. Raghav Iyer on Greams Road, Chennai: consultations, second opinions, cardiac tests, angioplasty and valve procedures.",
  where: "Heartline Centre, Greams Road, Chennai.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "type", label: "Request", type: "select" as const, options: ["Consultation", "Second opinion", "Coronary angioplasty", "Cardiac diagnostics", "Valve interventions", "Follow-up"], defaultValue: (["Consultation", "Second opinion", "Coronary angioplasty", "Cardiac diagnostics", "Valve interventions", "Follow-up"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "date", label: "Preferred OPD day", type: "select" as const, options: ["Monday", "Wednesday", "Friday", "Any"], half: true },
  { name: "history", label: "Symptoms or current diagnosis", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Request a consultation or second opinion"}
    sub={"Send your reports with your request. Our care coordinator calls within one working day."}
    fields={fields(preset)}
    submit={"Submit request"}
    success={"Request received. Our care coordinator will call within one working day."}
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">{"What to bring"}</p><p className="mt-1 opacity-75">{"Previous ECGs, echo and angiography reports, a list of current medicines and any discharge summaries."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Consultation & tests"} items={[["Consultation", "With Dr. Iyer", "₹1,500"], ["Second-opinion review", "Reports reviewed before you meet", "₹2,500"], ["ECG", "On site", "₹400"], ["2D echo", "On site", "₹2,800"], ["Treadmill test (TMT)", "On site", "₹2,200"], ["24-hour Holter", "Fitted and removed here", "₹3,500"]]} note={"Procedures such as angioplasty are quoted in a written estimate after consultation."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Interventional cardiology · Chennai"} title={"Dr. Raghav Iyer, MD, DM (Cardiology)"} text={"Twenty-two years of interventional cardiology, and a practice built on careful second opinions, including telling patients when they don't need a procedure."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Request a consultation"}</k.Btn><k.Btn href={k.tel} kind="outline" external>{"Call the cardiac line"}</k.Btn></>} note={"OPD Monday, Wednesday and Friday, 10 am – 2 pm"} />
      <k.Strip items={[["₹1,500", "Consultation"], ["22 years", "In cardiology"], ["24 hours", "Cardiac line"], ["Mon · Wed · Fri", "OPD days"]]} />
      <k.Section tone="soft"><k.Split photo={p.tall}><k.H2>{"Training & focus"}</k.H2><div className="mt-6"><k.Ticks items={["MBBS, MD (General Medicine), DM (Cardiology)", "Fellowship in interventional cardiology", "Complex angioplasty and valve interventions", "Preventive cardiology for young adults", "Senior consultant and cath lab director"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Don't wait on these warning signs"}</k.H3><div className="mt-4"><k.Table head={["Sign", "What to do"]} rows={[[<b key="t0" className="font-semibold">{"Chest pressure or pain spreading to the arm, jaw or back"}</b>, "Call 108 now"], [<b key="t1" className="font-semibold">{"New breathlessness climbing stairs"}</b>, "Book a consultation this week"], [<b key="t2" className="font-semibold">{"Palpitations with dizziness or fainting"}</b>, "Call our cardiac line"], [<b key="t3" className="font-semibold">{"Swelling in both ankles with tiredness"}</b>, "Book a consultation"]]} /></div></div></div></k.Section>
      <k.Section><k.H2 more={["Services & fees", to.services]}>{"Procedures & services"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From patients"}</k.H2><div className="mt-10"><k.Reviews items={[["Dr. Iyer reviewed my angiogram and advised medicines instead of a stent. Two years on, I'm well.", "Patient, 58, Chennai"], ["He explained every option clearly to my family before the procedure.", "Daughter of a patient, Adyar"], ["Home the day after my angioplasty, with a clear plan for recovery.", "Patient, 64, Coimbatore"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About the practice"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[4]}>
          <k.H2>{"A second opinion that you can trust"}</k.H2>
          <k.Prose className="mt-5"><p>{"Heartline Cardiology is the practice of Dr. Raghav Iyer, an interventional cardiologist with twenty-two years' experience. Many patients come to us for a second opinion before a recommended procedure, and Dr. Iyer reviews every second-opinion file personally."}</p><p>{"Where a stent or valve procedure is right, we explain why, what it involves and what it costs. Where medicines and lifestyle changes are enough, we say so."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["22 yrs", "In cardiology"], ["24 hrs", "Cardiac line"], ["1 day", "Coordinator call-back"], ["3", "OPD days a week"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.s.cardio, p.cta]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & fees"} crumb={[["Services & fees"]]} photo={p.s.cardio}><p className="mt-4 max-w-xl text-lg text-white/85">{"Consultations, second opinions, cardiac diagnostics, angioplasty and valve procedures."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Don't wait on these warning signs"}</k.H3><div className="mt-4"><k.Table head={["Sign", "What to do"]} rows={[[<b key="t0" className="font-semibold">{"Chest pressure or pain spreading to the arm, jaw or back"}</b>, "Call 108 now"], [<b key="t1" className="font-semibold">{"New breathlessness climbing stairs"}</b>, "Book a consultation this week"], [<b key="t2" className="font-semibold">{"Palpitations with dizziness or fainting"}</b>, "Call our cardiac line"], [<b key="t3" className="font-semibold">{"Swelling in both ankles with tiredness"}</b>, "Book a consultation"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Request a consultation"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`hl-${s.slug}`} items={s.faq} /></div></div>
        <div className="mt-12 rounded-[var(--r)] bg-[var(--soft)] p-5 text-sm"><p className="font-semibold">{"Medical information"}</p><p className="mt-1 opacity-80">{"Information on this website is not a substitute for medical advice. If you have chest pain now, call 108."}</p></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"OPD Monday, Wednesday and Friday, 10 am – 2 pm. The cardiac line answers 24 hours. In an emergency, call 108."} /></k.Section>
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
