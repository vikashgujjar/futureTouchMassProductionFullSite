import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* PipeLine Masters — MEP contractors for hospitals, hotels, IT parks and towers. Realistic corporate one-pager:
   capabilities, projects, sectors, safety, leadership and an enquiry form. Rajdhani + IBM Plex Sans, steel and rust. */

const p = getPhotos("plumber-07");
const L = realLanding({
  name: "PipeLine Masters",
  sub: "MEP contractors since 1996",
  links: [{ label: "Capabilities", href: "#services" }, { label: "Projects", href: "#projects" }, { label: "Safety", href: "#safety" }, { label: "FAQ", href: "#faq" }],
  cta: "Request a proposal",
  head: "font-rajdhani font-bold",
  body: "font-plex-sans",
  colors: { ac: "#c2410c", acDark: "#9f350a", ink: "#1e2327", bg: "#f5f6f7", soft: "#e8eaec", dark: "#1e2327" },
  radius: "2px",
  button: "2px",
  phone: "+91 22 6655 4400",
  address: "14th Floor, Dr. E. Moses Road, Mahalaxmi, Mumbai 400011",
  hours: [["Head office", "Mon – Sat, 9:30 am – 6:30 pm"]],
  email: "tenders@pipelinemasters.com",
  legal: "PipeLine Masters Engineering Ltd.",
});

const services = [
  { title: "Plumbing & drainage", text: "Domestic, flushing and hot water, pressure boosting, sanitary and storm drainage.", photo: p.gallery[0] },
  { title: "HT/LT electrical", text: "Substations, LT panels, bus ducts, DG synchronisation and cabling.", photo: p.gallery[3] },
  { title: "Fire protection", text: "Pump rooms, hydrants, sprinklers and fire NOC documentation.", photo: p.s.pipes },
  { title: "Building management", text: "BMS integration, energy metering and lighting control.", photo: p.s.wiring },
  { title: "Testing, commissioning & AMC", text: "Witnessed commissioning, defects liability and annual maintenance.", photo: p.about },
  { title: "Prefabrication", text: "Risers and pump-room spools built and tested off-site.", photo: p.gallery[1] },
];
const projects: [string, string, string][] = [["300-bed hospital tower expansion, Mumbai", "2025", "₹48 Cr"], ["220-key business hotel, Hyderabad", "2024", "₹22 Cr"], ["IT park office block, Bengaluru", "2024", "₹61 Cr"], ["Auto components plant, Pune", "2023", "₹35 Cr"], ["Residential towers, 2 × 42 floors, Thane", "2023", "₹54 Cr"]];

export default function Plumber07() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Mechanical · Electrical · Plumbing · Fire"
        title="MEP contracting for hospitals, hotels and high-rise towers."
        text="Design-build or execution to your consultant's design, across 14 states. Packages from about ₹5 Cr to over ₹60 Cr."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Request a proposal</L.Btn><L.Btn href="#projects" kind="light">Recent projects</L.Btn></>}
      />
      <L.Facts items={[["340+ projects", "Delivered since 1996"], ["1,150", "Skilled workforce"], ["14 states", "Pune · Bengaluru · Hyderabad · Delhi NCR offices"]]} />
      <L.Section id="services" tone="white">
        <L.H2 sub="Single packages or the complete MEP scope.">Capabilities</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="projects" tone="soft">
        <L.H2 sub="MEP contract value and year of completion.">Recent projects</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={projects.map(([a, b, c]) => [a, `Completed ${b}`, c])} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2>Sectors we work in</L.H2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["Healthcare", "Hospitals with critical power and phased retrofits."], ["Hospitality", "Hotels where 24-hour operations set the programme."], ["Commercial & IT", "Office blocks and IT parks with high-density power."], ["Industrial", "Plants and warehouses with process utilities."]].map(([h, x]) => <div key={h} className="border-l-4 border-[#c2410c] bg-[#f5f6f7] p-5"><p className="font-rajdhani text-xl font-bold">{h}</p><p className="mt-1 text-sm opacity-75">{x}</p></div>)}
        </div>
      </L.Section>
      <L.Section id="safety" tone="dark">
        <L.Split photo={p.tall} flip>
          <L.H2 light>Safety on every site</L.H2>
          <div className="mt-6"><L.Ticks light items={["6.2 million safe man-hours", "LTIFR of 0.00 since 2019", "48-hour induction for every worker", "Every worker insured"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Leadership</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Suresh Menon", role: "Managing Director · B.E. (Mechanical)" }, { name: "Vikram Deshpande", role: "Director, Projects · B.E. (Electrical)" }, { name: "Anil Joshi", role: "Head, Health & Safety" }]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["What do you need for a budgetary proposal?", "Drawings or a brief with built-up area, sector and target dates. We reply within 5 working days."], ["Do you take design-build packages?", "Yes, as well as execution-only packages to a consultant's design."], ["How do you report progress?", "Daily progress and QA logs, weekly reports and a monthly review with the client's project manager."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Request a proposal"
        sub="Send a brief or drawings. Our tendering team replies within 5 working days."
        fields={[...nameFields, { name: "company", label: "Company", type: "text", required: true, half: true }, { name: "email", label: "Work email", type: "email", required: true, half: true }, { name: "notes", label: "Project location, built-up area and dates", type: "textarea", rows: 4 }]}
        submit="Send enquiry"
        success="Thank you. Our tendering team will be in touch."
      />
    </L.Root>
  );
}
