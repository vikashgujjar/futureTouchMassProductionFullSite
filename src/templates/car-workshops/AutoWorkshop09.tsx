import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* FleetCare — commercial-fleet maintenance from MIDC Turbhe, Navi Mumbai. Realistic B2B one-page site: services,
   service levels, contract plans and a fleet-audit form. IBM Plex Sans throughout, white and teal. */

const p = getPhotos("auto-workshop-09");
const L = realLanding({
  name: "FleetCare",
  sub: "Fleet maintenance · Navi Mumbai",
  links: [{ label: "Services", href: "#services" }, { label: "Service levels", href: "#sla" }, { label: "Plans", href: "#plans" }, { label: "FAQ", href: "#faq" }],
  cta: "Free fleet audit",
  head: "font-plex-sans font-semibold",
  body: "font-plex-sans",
  colors: { ac: "#0f766e", acDark: "#0b5d57", ink: "#111c24", bg: "#ffffff", soft: "#eef5f4", dark: "#0f1d22" },
  radius: "6px",
  button: "4px",
  phone: "+91 91670 00247",
  address: "Plot C-17, TTC Industrial Area, MIDC Turbhe, Navi Mumbai 400705",
  hours: [["Breakdown desk", "24 × 7, all year"], ["Workshop bays", "Mon – Sat, 7 am – 11 pm"], ["Fleet accounts", "Mon – Fri, 9:30 am – 6:30 pm"]],
  email: "ops@fleetcare.co.in",
  legal: "FleetCare Workshop Pvt. Ltd.",
});

const services = [
  { title: "Preventive maintenance", text: "Schedules from kilometres and engine hours, booked before anything is due.", meta: "Turnaround ≤ 8 hours", photo: p.gallery[5] },
  { title: "24/7 breakdown recovery", text: "Mobile vans and tow trucks in the city and on the Pune and Nashik corridors.", meta: "City response ≤ 90 min", photo: p.gallery[3] },
  { title: "Diagnostics & DPF", text: "BS-VI emission faults, DEF/SCR warnings and DPF regeneration.", meta: "Repeat repairs ≤ 2%", photo: p.s.diagnostics },
  { title: "Compliance & fitness", text: "Fitness certificates, PUC, speed governors and tracking devices.", meta: "One renewal calendar", photo: p.gallery[4] },
  { title: "On-site depot technicians", text: "Our technicians and a parts store at your depot, for large fleets.", meta: "250+ vehicles", photo: p.gallery[2] },
  { title: "Live job board", text: "See every vehicle's status, bay and expected ready time.", meta: "Included in every contract", photo: p.gallery[1] },
];

export default function AutoWorkshop09() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Fleet maintenance · Mumbai & Navi Mumbai"
        title="Less downtime for your trucks, vans and buses."
        text="One contract for maintenance, breakdown recovery, diagnostics and compliance, priced per vehicle per month. For fleets of 10 vehicles and up."
        photos={[p.hero]}
        actions={<><L.Btn href="#contact">Book a free fleet audit</L.Btn><L.Btn href={L.tel} kind="outline">Breakdown desk 24 × 7</L.Btn></>}
        tone="soft"
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="Everything a commercial fleet needs, under one contract.">Services</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="sla" tone="soft">
        <L.Split photo={p.about}>
          <L.H2>Service levels in writing</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Every contract sets out the targets we work to, and your monthly report shows how we did against each one, vehicle by vehicle.</p>
          <div className="mt-6"><L.PriceList items={[["Breakdown response, city", undefined, "≤ 90 min"], ["Scheduled service turnaround", undefined, "≤ 8 hours"], ["Parts availability, top 200 parts", undefined, "≥ 95%"], ["Repeat-repair rate", undefined, "≤ 2%"]]} /></div>
        </L.Split>
      </L.Section>
      <L.Section id="plans" tone="white">
        <L.H2 center sub="Priced per vehicle, per month, after a free audit.">Contract plans</L.H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[["Starter", "10–49 vehicles", ["Preventive maintenance", "Monthly fleet report", "Business-hours breakdown recovery"]], ["Ops", "50–249 vehicles", ["Everything in Starter", "24/7 breakdown recovery", "Live dashboard", "Dedicated fleet advisor"]], ["Enterprise", "250+ vehicles", ["On-site depot technicians", "Parts inventory management", "Uptime-backed service levels"]]].map(([n, v, f]) => (
            <div key={n as string} className="rounded-[6px] border border-black/10 p-7"><p className="text-xl font-semibold">{n as string}</p><p className="mt-1 opacity-70">{v as string}</p><div className="mt-5"><L.Ticks items={f as string[]} /></div></div>
          ))}
        </div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Who you&apos;ll work with</L.H2>
        <div className="mt-10 max-w-3xl"><L.Team items={[{ name: "Vasant Deshmukh", role: "Head of workshops · 31 years on heavy vehicles", photo: p.team[2] }, { name: "Rhea Fernandes", role: "Senior technician · BS-VI diagnostics", photo: p.tall }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What fleet managers say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Our vans come in on quiet days now, not in the middle of a delivery run.", "Fleet manager, a parcel logistics company"], ["The breakdown desk picks up at 3 am and gives our control room a real ETA.", "Operations head, a staff-transport operator"], ["Fitness and PUC renewals are finally on one calendar. Nothing has lapsed since.", "Transport manager, a school group"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How is a contract priced?", "Per vehicle, per month, by vehicle type, age and plan. We quote after a free audit of five vehicles."], ["Is there a lock-in?", "Only the first 90 days. After that, either side can end it with 30 days' notice."], ["What's the smallest fleet you take?", "Ten vehicles. Smaller fleets can use the workshop at ad-hoc rates."], ["What happens in the free audit?", "A fleet engineer inspects five vehicles and shares a cost-per-kilometre benchmark."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a free fleet audit"
        sub="Our fleet accounts team will call within one working day to arrange it."
        fields={[...nameFields, { name: "company", label: "Company", type: "text", half: true }, { name: "size", label: "Fleet size", type: "select", options: ["10–49 vehicles", "50–249 vehicles", "250+ vehicles"], half: true }, { name: "types", label: "Vehicle types (optional)", type: "text" }]}
        submit="Request an audit"
        success="Thanks. We'll call you within one working day."
      />
    </L.Root>
  );
}
