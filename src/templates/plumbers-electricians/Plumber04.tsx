import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Spark Electric — licensed electricians in Andheri East, Mumbai. Realistic one-page site: services and prices,
   safe working steps, tests we record, team and booking. Bebas Neue + Rubik, black and signal yellow. */

const p = getPhotos("plumber-04");
const L = realLanding({
  name: "Spark Electric",
  sub: "Licensed electricians · Mumbai",
  links: [{ label: "Services", href: "#services" }, { label: "Safety", href: "#safety" }, { label: "Team", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Book an electrician",
  head: "font-bebas tracking-wide",
  body: "font-rubik",
  colors: { ac: "#f5c518", acDark: "#d9ad0f", ink: "#141414", bg: "#fafaf7", soft: "#f1efe6", dark: "#141414", onAc: "#141414" },
  radius: "4px",
  button: "4px",
  phone: "+91 98200 45678",
  whatsapp: true,
  address: "Unit 7, Sona Udyog, Andheri East, Mumbai 400069",
  hours: [["Mon – Sat", "9 am – 8 pm"], ["Emergency line", "24 hours, every day"]],
  email: "jobs@sparkelectric.co.in",
  legal: "Spark Electric Contracting LLP",
  header: "dark",
});

const services = [
  { title: "Fault finding", text: "Tripping, flicker or dead sockets traced to the cause and fixed.", price: "₹399 visit", meta: "Same day", photo: p.about },
  { title: "Panels & DB upgrades", text: "New boards with RCBO protection and a safe inverter changeover.", price: "from ₹16,500", meta: "1 day", photo: p.gallery[3] },
  { title: "Rewiring", text: "Full-flat concealed rewiring in FRLS copper, certified circuit by circuit.", price: "from ₹68,000", meta: "6–10 days (2BHK)", photo: p.s.wiring },
  { title: "Lighting", text: "Profile, cove and track lighting with drivers and dimmers done properly.", price: "from ₹38,000", meta: "3–5 days", photo: p.s.lights },
  { title: "EV chargers", text: "7.4 kW and 22 kW chargers with the load paperwork handled.", price: "from ₹14,500", meta: "1 day", photo: p.gallery[1] },
];

export default function Plumber04() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Licensed electricians · Western suburbs, Mumbai"
        title="Electrical work done safely, with the test readings to prove it."
        text="Fault finding, panel upgrades, rewiring, lighting and EV chargers for flats, shops, studios and societies since 2012."
        photo={p.s.wiring}
        actions={<><L.Btn href="#contact">Book an electrician</L.Btn><L.Btn href={L.wa} kind="light">WhatsApp us</L.Btn></>}
      />
      <L.Facts items={[["Visit & diagnosis ₹399", "Credited against any job"], ["Labour ₹650 an hour", "Licensed electrician, tools included"], ["Emergency line", "24 hours, every day"]]} />
      <L.Section id="services" tone="white">
        <L.H2 sub="Rewiring, panel and EV prices include materials and the test certificate.">Services & prices</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="safety" tone="soft">
        <L.Split photo={p.s.panel} flip>
          <L.H2>How we work safely</L.H2>
          <div className="mt-6"><L.Ticks items={["Supply switched off and locked at the board, with our tag on it", "A voltage tester proves the circuit is dead before anyone touches it", "Only licensed electricians, FRLS copper and branded switchgear", "Insulation, continuity, polarity and RCD tests, signed by the supervisor"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="white">
        <L.H2 sub="Recorded on every rewiring, panel and EV job.">Tests you receive in writing</L.H2>
        <div className="mt-8 max-w-2xl"><L.PriceList items={[["Insulation resistance", "Every circuit", "≥ 200 MΩ"], ["Earth continuity", "Every point", "≤ 0.5 Ω"], ["RCD trip time", "Every RCBO", "≤ 30 ms"], ["Voltage drop (EV)", "At full load", "≤ 3%"]]} /></div>
      </L.Section>
      <L.Section id="team" tone="soft">
        <L.H2>Our team</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Rakesh Pawar", role: "Supervisor · Class-A contractor licence", photo: p.team[0] }, { name: "Imtiaz Khan", role: "Senior electrician · since 2014", photo: p.team[1] }, { name: "Deepak More", role: "EV & lighting technician · since 2018", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What clients say</L.H2>
        <div className="mt-10"><L.Reviews items={[["They rewired our flat in eight days and gave us a test certificate for every circuit.", "Ritika S., Versova"], ["Lighting and power for two studios, finished on the promised date. Zero hum.", "Studio manager, Andheri West"], ["Six EV chargers in our basement, with the load paperwork done for us.", "Society secretary, Powai"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Are your electricians licensed?", "Every electrician holds a state wireman licence; our supervisor holds a Class-A contractor licence. Ask to see it on arrival."], ["Can you add a circuit for an AC or EV charger?", "Yes. We check your sanctioned load first, then run a dedicated circuit."], ["How do payments work?", "Repairs are paid on completion. Rewiring, panel and EV jobs need a 50% materials advance."], ["Do you work at night?", "The emergency line runs 24 hours. Shop and office work can be scheduled after closing."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book an electrician"
        sub="We'll call within the hour (9 am – 8 pm) to fix a visit."
        fields={[...nameFields, { name: "service", label: "What do you need?", type: "select", options: services.map((s) => s.title), half: true }, { name: "area", label: "Area / building", type: "text", half: true }, { name: "notes", label: "What's happening? (optional)", type: "textarea", rows: 3 }]}
        submit="Request a visit"
        success="Thanks. We'll call you within the hour."
      />
    </L.Root>
  );
}
