import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Little Sprouts Pediatrics, the website: a children's clinic in Koregaon Park, Pune. Warm cream and sky blue, Fredoka headings, a friendly paediatric layout: fees, vaccine chart, doctors and a visit-booking form. */

const k = realSite({
  to, info, links,
  name: "Little Sprouts",
  sub: "Children's clinic · Koregaon Park",
  cta: "Book a visit",
  head: "font-fredoka",
  colors: { ac: "#2f8de4", acDark: "#1f74c4", ink: "#1f2d4d", bg: "#fffbef", soft: "#fdf0c9", dark: "#1f2d4d" },
  radius: "22px",
  button: "999px",
  header: "bar",
  top: "Night fever? Our doctor-on-call line is open till midnight · Separate sick and well waiting rooms",
  whatsapp: true,
  about: "A children's clinic in Koregaon Park, Pune, for newborns to teenagers: check-ups, vaccinations, growth checks and same-day sick visits.",
  where: "Lane 6, Koregaon Park, Pune.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "child", label: "Child's name and age", type: "text" as const, half: true },
  { name: "visit", label: "Visit for", type: "select" as const, options: ["Sick visits", "Vaccinations", "Growth & development", "Newborn care"], defaultValue: (["Sick visits", "Vaccinations", "Growth & development", "Newborn care"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "doctor", label: "Doctor", type: "select" as const, options: ["First available", "Dr. Pooja Nair", "Dr. Karan Bhatia", "Dr. Shaan Rao"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a visit"}
    sub={"We'll send a reminder (and a colouring sheet) on WhatsApp."}
    fields={fields(preset)}
    submit={"Book it"}
    success={"Yay, you're booked! We'll send a reminder on WhatsApp."}
    side={<div className="mt-6 rounded-[22px] bg-white p-5"><p className="font-semibold">{"Sick today?"}</p><p className="mt-1 opacity-75">{"We keep same-day slots for sick children. Call us and we'll fit you in."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Fees"} items={[["Consultation", "Sick visit or check-up", "₹600"], ["Newborn visit", "First two weeks, at the clinic", "₹800"], ["Newborn home visit", "First two weeks, within 8 km", "₹1,500"], ["Vaccination visit", "Consultation; vaccine charged at MRP", "₹300"], ["Growth & development check", "Milestones, nutrition, speech", "₹800"]]} note={"Vaccines are charged at MRP. Follow-ups within 5 days for the same illness are free."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Children's clinic · Koregaon Park, Pune"} title={"A children's clinic where the waiting room is a playroom."} text={"Newborn care, vaccinations, growth checks and same-day sick visits, with paediatricians who are as good with parents as they are with children."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="light">{"Book a visit"}</k.Btn><k.Btn href={k.tel} kind="ghost" external>{"Call the clinic"}</k.Btn></>} />
      <k.Strip items={[["₹600", "Consultation"], ["Same day", "Sick visits"], ["Till midnight", "Doctor-on-call line"], ["0–16", "Years"]]} />
      <k.Section tone="white"><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"First-year vaccine chart"}</k.H3><div className="mt-4"><k.Table head={["Age", "Vaccines"]} rows={[[<b key="t0" className="font-semibold">{"Birth"}</b>, "BCG, OPV-0, Hep B-1"], [<b key="t1" className="font-semibold">{"6 weeks"}</b>, "DTaP, IPV, Hib, Hep B, PCV, Rotavirus"], [<b key="t2" className="font-semibold">{"10 weeks"}</b>, "DTaP, IPV, Hib, PCV, Rotavirus"], [<b key="t3" className="font-semibold">{"14 weeks"}</b>, "DTaP, IPV, Hib, PCV, Rotavirus"], [<b key="t4" className="font-semibold">{"9 months"}</b>, "MMR-1, Typhoid conjugate"], [<b key="t5" className="font-semibold">{"12 – 15 months"}</b>, "Hep A, Varicella, MMR-2, PCV booster"]]} /></div><p className="mt-3 text-sm opacity-60">{"As per the Indian Academy of Pediatrics schedule. Your paediatrician will confirm what your child needs. We send WhatsApp reminders before every dose."}</p></div></div></k.Section>
      <k.Section><k.H2 more={["Care & fees", to.services]}>{"How we care for your little ones"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[5]}><k.H2>{"Made for little ones"}</k.H2><div className="mt-6"><k.Ticks items={["Play corner with blocks, books and a fish tank", "A sticker for every brave arm", "A quiet, private room for feeding and changing", "Separate sick and well waiting areas", "Numbing patches available for vaccines"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Say hello to our doctors"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Pooja Nair", role: "MBBS, MD (Paediatrics)", photo: p.team[0] }, { name: "Dr. Karan Bhatia", role: "MBBS, DNB (Neonatology)", photo: p.team[1] }, { name: "Dr. Shaan Rao", role: "Child nutrition & growth", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From parents"}</k.H2><div className="mt-10"><k.Reviews items={[["Dr. Pooja calmed my toddler and me in about two minutes.", "Aditi, Koregaon Park"], ["The vaccine reminders on WhatsApp mean we've never missed a dose.", "Sameer, Kalyani Nagar"], ["Called the doctor-on-call line at 11 pm with a fever question and got clear advice.", "Neha, Viman Nagar"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Little Sprouts"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>{"Children first, parents always"}</k.H2>
          <k.Prose className="mt-5"><p>{"Little Sprouts is a children's clinic in Koregaon Park with three doctors who look after children from birth to sixteen. We built the clinic around children: a play corner instead of a waiting hall, a feeding room for parents, and separate sick and well waiting areas."}</p><p>{"We send reminders before every vaccine, keep same-day slots for sick children and run a doctor-on-call line until midnight, so you're never left wondering at night."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["3", "Children's doctors"], ["0–16", "Years"], ["Midnight", "Doctor-on-call until"], ["7 days", "Open a week"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Say hello to our doctors"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Pooja Nair", role: "MBBS, MD (Paediatrics)", photo: p.team[0] }, { name: "Dr. Karan Bhatia", role: "MBBS, DNB (Neonatology)", photo: p.team[1] }, { name: "Dr. Shaan Rao", role: "Child nutrition & growth", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Care & fees"} crumb={[["Care & fees"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Newborn care, vaccinations, growth checks and same-day sick visits."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"First-year vaccine chart"}</k.H3><div className="mt-4"><k.Table head={["Age", "Vaccines"]} rows={[[<b key="t0" className="font-semibold">{"Birth"}</b>, "BCG, OPV-0, Hep B-1"], [<b key="t1" className="font-semibold">{"6 weeks"}</b>, "DTaP, IPV, Hib, Hep B, PCV, Rotavirus"], [<b key="t2" className="font-semibold">{"10 weeks"}</b>, "DTaP, IPV, Hib, PCV, Rotavirus"], [<b key="t3" className="font-semibold">{"14 weeks"}</b>, "DTaP, IPV, Hib, PCV, Rotavirus"], [<b key="t4" className="font-semibold">{"9 months"}</b>, "MMR-1, Typhoid conjugate"], [<b key="t5" className="font-semibold">{"12 – 15 months"}</b>, "Hep A, Varicella, MMR-2, PCV booster"]]} /></div><p className="mt-3 text-sm opacity-60">{"As per the Indian Academy of Pediatrics schedule. Your paediatrician will confirm what your child needs. We send WhatsApp reminders before every dose."}</p></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Care & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a visit"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ls-${s.slug}`} items={s.faq} /></div></div>
        <div className="mt-12 rounded-[var(--r)] bg-[var(--soft)] p-5 text-sm"><p className="font-semibold">{"In an emergency"}</p><p className="mt-1 opacity-80">{"If your child has trouble breathing, a seizure, is very drowsy or floppy, call 108 or go to the nearest hospital emergency department."}</p></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"More at Little Sprouts"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.hero} />
      <k.Section><k.ContactCards note={"Open Monday to Saturday 9 am – 8 pm and Sunday 10 am – 1 pm. The doctor-on-call line is open until midnight every day."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[2]} />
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
