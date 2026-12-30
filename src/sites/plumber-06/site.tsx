import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, packages, reviews, scenes, services, steps, team, to, type Service } from "./data";

/* Circuit House, the website: home automation in Jubilee Hills. White and indigo, Sora + Inter Tight, package
   cards, scene examples as plain lists. */

const k = realSite({
  to, info, links,
  name: "Circuit House",
  sub: "Home automation · Hyderabad",
  cta: "Book a home visit",
  head: "font-sora font-semibold",
  colors: { ac: "#4f46e5", acDark: "#4338ca", ink: "#151827", bg: "#f8f8fc", soft: "#ecebf9", dark: "#151827" },
  radius: "16px",
  button: "999px",
  header: "bar",
  top: "Experience centre Tue – Sun, 10 am – 7 pm · Road No. 36, Jubilee Hills",
  about: "Smart lighting, climate, security and networks for Hyderabad homes. Retrofit switches in your existing boxes, and support every day from 8 am to 10 pm.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Interested in", type: "select" as const, options: [...services.map((s) => s.name), ...packages.map((x) => `${x.n} package`), "Not sure yet"], defaultValue: preset ?? services[0].name, half: true },
  { name: "home", label: "Home", type: "select" as const, options: ["2BHK", "3BHK", "4BHK or larger", "Independent house / villa", "Under construction"], half: true },
  { name: "area", label: "Area", type: "text" as const, half: true },
  { name: "date", label: "Preferred visit date", type: "date" as const, half: true },
  { name: "notes", label: "What would you like to automate? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a home visit"
    sub="A free 45-minute walkthrough to map your rooms and switches. You get a fixed price before anything is drilled. Or visit the experience centre to try it first."
    fields={fields(preset)}
    submit="Request a visit"
    success="Thank you. We'll call you to fix a time for the walkthrough."
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From <b className="font-semibold">{s.from}</b></span> }));
const packageCards = (
  <div className="grid gap-6 md:grid-cols-3">
    {packages.map((x) => (
      <div key={x.n} className={x.hot ? "rounded-[16px] border-2 border-[#4f46e5] bg-white p-6" : "rounded-[16px] border border-[#151827]/12 bg-white p-6"}>
        {x.hot && <p className="mb-2 inline-block rounded-full bg-[#4f46e5] px-3 py-0.5 text-xs font-semibold text-white">Most popular</p>}
        <p className="font-sora text-xl font-semibold">{x.n}</p>
        <p className="text-sm opacity-65">{x.d}</p>
        <p className="mt-3 text-3xl font-semibold">{x.pr}</p>
        <div className="mt-5"><k.Ticks items={x.f} /></div>
      </div>
    ))}
  </div>
);

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Home automation in Hyderabad"
        title="Lights, ACs and locks that work from one tap."
        text="Circuit House fits smart switches into your existing boxes, so most homes need no re-plastering. We design the scenes with you, install, and train the whole family."
        photo={p.gallery[2]}
        photo2={p.gallery[5]}
        actions={<><k.Btn href={k.ctaHref}>Book a free home visit</k.Btn><k.Btn href={to.services} kind="outline">Services & prices</k.Btn></>}
        note={<><span>Keep your switch plates</span><span>Works without internet</span><span>Fixed price before drilling</span></>}
      />
      <k.Section>
        <k.H2 sub="Start with one room and add more later. Everything joins the same app." more={["All services", to.services]}>What we automate</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Device prices included. Final price fixed after the walkthrough.">Packages</k.H2>
        <div className="mt-10">{packageCards}</div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="Three examples of what one tap or one sentence can do.">A day at home</k.H2>
        <div className="mt-10"><k.Cards items={scenes.map(([t, n, photo, list]) => ({ kicker: t, title: n, photo, text: list.join(" · ") }))} /></div>
      </k.Section>
      <k.Section>
        <k.H2>How it works</k.H2>
        <div className="mt-8"><k.Steps items={steps} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 center>What families say</k.H2>
        <div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q.replace(/[“”]/g, "\""), r.n, r.a])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Circuit House" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>Smart homes your parents can use</k.H2>
          <k.Prose className="mt-5">
            <p>Karthik Reddy started Circuit House in Jubilee Hills to make home automation simple: switches that still work by hand, scenes named the way families talk, and a hub that keeps running when the internet drops.</p>
            <p>Our experience centre on Road No. 36 is open Tuesday to Sunday. Come and try the scenes before you decide.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our team</k.H2>
        <div className="mt-10"><k.Team items={people} round /></div>
      </k.Section>
      <k.Section tone="white"><k.H2>How a project runs</k.H2><div className="mt-8"><k.Steps items={steps} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.panel}><p className="mt-4 max-w-xl text-lg text-white/85">Starting prices including devices. Billed 50% on order, 40% on installation and 10% after two weeks of settling in.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <k.PriceList title="Starting prices" items={services.map((s) => [s.name, s.line, s.from])} />
      </k.Section>
      <k.Section tone="soft"><k.H2>Packages</k.H2><div className="mt-10">{packageCards}</div></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const [sceneName, sceneSteps] = s.scene;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from} lines={["Devices and installation included", "Free home walkthrough first"]} button="Book a home visit" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12"><k.H3>Features</k.H3><div className="mt-4"><k.Table head={["Feature", "What it does"]} rows={s.features.map(([a, b]) => [a, b])} min="min-w-0" /></div></div>
        <div className="mt-12 rounded-[16px] bg-[#ecebf9] p-6"><k.H3>Example scene: {sceneName}</k.H3><div className="mt-4"><k.Ticks items={sceneSteps} /></div></div>
        <div className="mt-12"><k.H3>How we install it</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ch-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note="Visit the experience centre to try lighting scenes, smart locks and climate control before you decide. No appointment needed during opening hours." /></k.Section>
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
