import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* FlowRight Plumbing — 24-hour plumbers in Pune. Realistic one-page site: phone first, starting prices,
   how a visit works, guarantee, areas and booking. Archivo Black + Archivo, safety orange and charcoal. */

const p = getPhotos("plumber-01");
const p3 = getPhotos("plumber-03");
const L = realLanding({
  name: "FlowRight Plumbing",
  sub: "24-hour plumbers · Pune",
  links: [{ label: "Services", href: "#services" }, { label: "How it works", href: "#how" }, { label: "Areas", href: "#areas" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a plumber",
  head: "font-archivo-black",
  body: "font-archivo",
  colors: { ac: "#e4572e", acDark: "#c44522", ink: "#1f2328", bg: "#f7f6f4", soft: "#efebe6", dark: "#1f2328" },
  radius: "6px",
  button: "6px",
  phone: "1800 209 4455",
  address: "Senapati Bapat Road, Pune 411016",
  hours: [["Emergencies", "24 hours, every day"], ["Office & quotes", "Mon – Sat, 8 am – 8 pm"]],
  email: "help@flowright.in",
  legal: "FlowRight Home Services Pvt. Ltd.",
});

const services = [
  { title: "Leak detection & repair", text: "Thermal camera finds hidden leaks, so we open one tile, not a wall.", price: "from ₹799", meta: "60–90 min", photo: p.s.pipes },
  { title: "Blocked drains", text: "Kitchen, bathroom and sewer lines cleared with a spring or jetter.", price: "from ₹649", meta: "45–60 min", photo: p.s.fixtures },
  { title: "Bathroom fittings", text: "Mixers, showers, WCs and concealed cisterns fitted and pressure-tested.", price: "from ₹499", meta: "1–6 hours", photo: p.cta },
  { title: "Geysers & water heaters", text: "Element, thermostat and valve repairs; new geysers fitted with earthing.", price: "from ₹599", meta: "45–120 min", photo: p3.hero },
  { title: "Water pumps & tanks", text: "Pressure pumps, float valves and overhead tank cleaning.", price: "from ₹699", meta: "1–3 hours", photo: p.gallery[4] },
  { title: "Annual maintenance", text: "Two check-ups a year, priority dispatch and 15% off repairs.", price: "₹2,499/yr", meta: "2 visits", photo: p.about },
];
const areas = ["Kothrud", "Baner", "Aundh", "Wakad", "Hinjewadi", "Viman Nagar", "Kharadi", "Hadapsar", "Koregaon Park", "Camp", "Pimpri", "Chinchwad", "Magarpatta", "Bavdhan", "Wagholi", "Sinhagad Road"];

export default function Plumber01() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Plumbers in Pune & PCMC · Open 24 hours"
        title="A plumber at your door in about an hour."
        text="Leaks, blocked drains, geysers and pumps. Employed, uniformed plumbers, a written price before any work, and a 12-month guarantee."
        photo={p.hero}
        actions={<><L.Btn href={L.tel}>Call 1800 209 4455</L.Btn><L.Btn href="#contact" kind="light">Book online</L.Btn></>}
      />
      <L.Facts items={[["Call-out ₹299", "₹499 from 10 pm to 7 am. Waived if you go ahead."], ["Under 60 minutes", "Average arrival, day or night"], ["12-month guarantee", "Same fault fixed free"]]} />
      <L.Section id="services" tone="white">
        <L.H2 sub="Starting prices for labour, including GST. Parts at the dealer price.">Services & prices</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="how" tone="soft">
        <L.H2>How a visit works</L.H2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["Call us", "A dispatcher answers, not a menu. You get the plumber's name and arrival time."], ["Get a price", "The plumber finds the cause and sends a written price on WhatsApp."], ["The repair", "Dust sheets down, work tested, area cleaned before we leave."], ["Pay after", "UPI, card or cash. The guarantee is printed on your invoice."]].map(([h, x], i) => (
            <li key={h} className="rounded-[6px] bg-white p-5"><p className="font-archivo-black text-3xl text-[#e4572e]">{i + 1}</p><p className="mt-2 font-semibold">{h}</p><p className="mt-1 text-sm opacity-75">{x}</p></li>
          ))}
        </ol>
      </L.Section>
      <L.Section tone="white">
        <L.Split photo={p.s.bath}>
          <L.H2>Our promises</L.H2>
          <div className="mt-6"><L.Ticks items={["Written price before anything is opened. Say no and you pay only the call-out.", "A 30-minute arrival window. Late beyond it? ₹200 off the bill.", "No acid in your drains, ever.", "Every plumber is a FlowRight employee, trained in-house."]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>What customers say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Pipe burst at 2 am. They were here by 2:40 and had it fixed before sunrise.", "Aditya P., Baner"], ["Transparent pricing, no upselling, and they cleaned up after themselves.", "Meenal K., Kothrud"], ["Replaced our whole bathroom fitting in a day. Neat work and a fair price.", "Rohit S., Wakad"]]} /></div>
      </L.Section>
      <L.Section id="areas" tone="white">
        <L.H2 sub="Just outside these areas? Call and ask.">Areas we cover</L.H2>
        <p className="mt-6 text-lg leading-relaxed">{areas.join(" · ")}</p>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["What should I do while I wait?", "Shut the main valve (near the meter or the overhead tank outlet), switch off the geyser, and move valuables away from the water."], ["Do you charge more at night?", "The call-out is ₹499 between 10 pm and 7 am. Repair prices are the same."], ["How can I pay?", "UPI, card or cash after the job. Societies and offices can pay by invoice."], ["Are your plumbers employees?", "Yes. Every technician is a trained, verified FlowRight employee in uniform."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a plumber"
        sub="Send the form and our office will call back within 15 minutes. For a leak or burst right now, please call."
        fields={[...nameFields, { name: "service", label: "What do you need?", type: "select", options: [...services.map((s) => s.title), "Something else"], half: true }, { name: "area", label: "Area", type: "text", half: true }, { name: "notes", label: "Describe the problem (optional)", type: "textarea", rows: 3 }]}
        submit="Request a visit"
        success="Thanks. Our office will call you back shortly."
      />
    </L.Root>
  );
}
