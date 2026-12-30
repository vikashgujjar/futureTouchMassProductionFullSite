import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Volt & Wire Electricals — electrical contractor in HSR Layout, Bengaluru. Realistic one-page site: services
   with starting prices, how a project runs, recent jobs, standards and a survey form. Red Hat Display, teal on white. */

const p = getPhotos("plumber-02");
const L = realLanding({
  name: "Volt & Wire",
  sub: "Electrical contractors",
  links: [{ label: "Services", href: "#services" }, { label: "Process", href: "#process" }, { label: "Projects", href: "#projects" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a survey",
  head: "font-red-hat font-bold",
  body: "font-red-hat",
  colors: { ac: "#0f766e", acDark: "#0b5d57", ink: "#16211f", bg: "#ffffff", soft: "#eef5f3", dark: "#10201d" },
  radius: "10px",
  button: "8px",
  phone: "+91 80 4987 6543",
  address: "No. 88, 2nd Cross, HSR Layout Sector 6, Bengaluru 560102",
  hours: [["Monday – Saturday", "9 am – 7 pm"], ["Breakdown line", "24 hours for contract clients"]],
  email: "projects@voltandwire.in",
  legal: "Volt & Wire Electricals Pvt. Ltd.",
});

const services = [
  { title: "Distribution boards", text: "DB upgrades with RCCB/RCBO protection and balanced phases.", price: "from ₹18,500", photo: p.s.panel },
  { title: "Complete rewiring", text: "Concealed FRLS copper in conduit, room by room while you live in.", price: "from ₹1,450 / point", photo: p.s.wiring },
  { title: "Lighting design", text: "Layered LED schemes with a lux plan and a fitting schedule.", price: "from ₹45,000", photo: p.s.lights },
  { title: "Energy audits", text: "Thermal scans and 7-day power logging, ranked by risk and payback.", price: "from ₹12,000", photo: p.gallery[2] },
  { title: "Earthing & surge protection", text: "Chemical earth pits and Type 2 surge protection at the main board.", price: "from ₹9,800", photo: p.gallery[3] },
  { title: "Maintenance contracts", text: "Quarterly thermal scans and a 24-hour breakdown line.", price: "On request", photo: p.hero },
];
const projects: [string, string, string][] = [["Tech park floor fit-out, Outer Ring Road", "420 kW", "28 days"], ["Villa automation & rewiring, Sarjapur", "38 kW", "12 days"], ["Restaurant kitchen three-phase, Indiranagar", "75 kW", "6 days"], ["School block rewiring, Jayanagar", "110 kW", "21 days"], ["Apartment common-area lighting, Whitefield", "24 kW", "9 days"]];

export default function Plumber02() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Electrical contractors in Bengaluru since 2007"
        title="Electrical work with a drawing before and a test report after."
        text="Distribution boards, rewiring, lighting and audits for homes, offices, restaurants and schools. Free site survey for projects."
        photos={[p.hero, p.s.panel, p.s.wiring]}
        actions={<><L.Btn href="#contact">Book a site survey</L.Btn><L.Btn href="#services" kind="outline">Services & prices</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="services" tone="soft">
        <L.H2 sub="Starting prices, excluding GST. Your quote follows the survey.">What we do</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="process" tone="white">
        <L.Split photo={p.about}>
          <L.H2>How a project runs</L.H2>
          <ol className="mt-6 space-y-4">
            {[["Survey", "Every circuit metered; the existing board photographed and charted."], ["Drawing & quote", "A single-line diagram for your approval, with a written quote in three working days."], ["Installation", "A licensed supervisor on site every working day."], ["Test & hand over", "Insulation, earth and RCD readings handed over in writing."]].map(([h, x], i) => <li key={h} className="flex gap-4"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0f766e] font-bold text-white">{i + 1}</span><span><b>{h}.</b> <span className="opacity-75">{x}</span></span></li>)}
          </ol>
        </L.Split>
      </L.Section>
      <L.Section id="projects" tone="soft">
        <L.H2>Recent projects</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={projects.map(([a, b, c]) => [a, c, b])} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2>Standards we work to</L.H2>
        <div className="mt-8"><L.Ticks cols items={["National Electrical Code and the relevant Indian Standards", "ISI-marked FRLS copper cable, branded switchgear", "Every installation insulation- and earth-tested", "Every electrician holds a valid wireman licence", "Help with inspection and load-sanction paperwork", "5-year workmanship warranty"]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>What clients say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Their single-line drawings were better than our consultant's. Floor handed over two days early.", "Facilities head, tech park"], ["They rewired a lived-in house room by room, with power back every evening.", "Kavitha R., Sarjapur"], ["Three-phase kitchen done in six days, between services. Not one trip since.", "Restaurant owner, Indiranagar"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Is the site survey free?", "For projects, yes. For single repairs or audits, the visit fee is adjusted against the work."], ["How do you price rewiring?", "Per point, by type, with conduit and cable included. You see the count on the drawing."], ["How do payments work?", "40% advance for materials, 40% at rough-in inspection and 20% on handover with the test report."], ["Do you do commercial work?", "Yes: offices, restaurants, schools and retail fit-outs up to about 500 kW."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Book a site survey"
        sub="An engineer will call within 4 working hours to fix a time."
        fields={[...nameFields, { name: "service", label: "Type of work", type: "select", options: services.map((s) => s.title), half: true }, { name: "location", label: "Area", type: "text", half: true }, { name: "notes", label: "Tell us about the job (optional)", type: "textarea", rows: 3 }]}
        submit="Request survey"
        success="Thank you. An engineer will call you within 4 working hours."
      />
    </L.Root>
  );
}
