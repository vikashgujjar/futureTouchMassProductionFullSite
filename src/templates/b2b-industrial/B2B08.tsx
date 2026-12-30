import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Kinetic Automation — an industrial automation integrator in Pune. Realistic one-page site: solutions, recent projects, the plant data stack, customer feedback, FAQ and an audit form. Unbounded + Manrope, cyan. */

const p = getPhotos("b2b-08");
const L = realLanding({
  name: "Kinetic Automation",
  sub: "Industrial automation · Pune",
  links: [{ label: "Solutions", href: "#solutions" }, { label: "Projects", href: "#projects" }, { label: "Data stack", href: "#stack" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a free audit",
  head: "font-unbounded font-semibold",
  body: "font-manrope",
  colors: { ac: "#22d3ee", acDark: "#06b6d4", ink: "#0a0f14", bg: "#ffffff", soft: "#eef6f8", dark: "#0a0f14", onAc: "#0a0f14" },
  radius: "12px",
  button: "999px",
  phone: "+91 20 6790 1122",
  address: "Chakan Industrial Area, Pune 410501",
  hours: [["Office", "Mon – Sat, 9 am – 6:30 pm"], ["Service support", "24 × 7 for contracted plants"], ["Audit visits", "Scheduled within 2 weeks"]],
  email: "solutions@kineticauto.in",
  legal: "Kinetic Automation Systems Pvt. Ltd.",
  header: "dark",
});

export default function B2B08() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Industrial automation · Pune"} title={"Your line, running itself."} text={"Robotic cells, controls, machine vision and plant monitoring for auto, pharma and FMCG plants, starting with a free one-day audit."} photos={[p.gallery[0]]} actions={<><L.Btn href="#contact">{"Book a free audit"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="solutions" tone="white">
        <L.H2>{"Solutions"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Robotic cells", text: "Welding, palletising, machine tending and pick-and-place.", meta: "Turnkey", photo: p.gallery[0] }, { title: "PLC & SCADA", text: "Controls, HMI design and plant-wide SCADA.", meta: "Any major vendor", photo: p.s.factory }, { title: "Machine vision", text: "Automatic defect detection and rejection.", meta: "At line speed", photo: p.gallery[5] }, { title: "Intralogistics", text: "Conveyors, mobile robots and sortation linked to your WMS.", meta: "Conveyors & mobile robots", photo: p.gallery[2] }]} /></div>
      </L.Section>
      <L.Section id="projects" tone="soft"><L.H2>{"Recent projects"}</L.H2><div className="mt-8"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Customer"}</th><th scope="col" className="px-4 py-3 font-semibold">{"What we built"}</th><th scope="col" className="px-4 py-3 font-semibold">{"What changed"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Tier-1 auto supplier, Pune"}</th><td className="px-4 py-3 opacity-80">{"Robotic MIG welding cell"}</td><td className="px-4 py-3 opacity-80">{"Higher throughput, consistent weld quality"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Pharma packaging, Baddi"}</th><td className="px-4 py-3 opacity-80">{"Vision inspection on a blister line"}</td><td className="px-4 py-3 opacity-80">{"Defective packs rejected automatically"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"FMCG plant, Hosur"}</th><td className="px-4 py-3 opacity-80">{"Palletising cell with mobile robots"}</td><td className="px-4 py-3 opacity-80">{"Manual lifting removed from end of line"}</td></tr></tbody></table></div></div></L.Section>
      <L.Section id="stack" tone="white"><L.H2>{"The plant data stack"}</L.H2><div className="mt-8"><L.Ticks cols items={["Sense: Vision cameras, vibration and energy sensors on every line.", "Connect: Edge gateways that talk to PLCs from any major vendor.", "Decide: Dashboards and alerts for downtime, scrap and changeovers.", "Act: Cobots, mobile robots and automated quality rejection."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our customers"}</L.H2><div className="mt-10"><L.Reviews items={[["The audit found three projects; the first paid back within the year.", "Plant head, auto components"], ["They connected presses from three different decades to one dashboard.", "Maintenance manager, metal pressing"], ["Commissioning was on schedule and our operators were trained before handover.", "Operations head, FMCG"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Will it work with our old machines?", "Usually, yes. Retrofit sensors and gateways connect to machines from the 1990s onwards without replacing controllers."], ["How long until we see results?", "A pilot line goes live in 6 to 8 weeks, and most plants see improvements within the first quarter."], ["Is our data secure?", "Data stays on your premises by default, with role-based access and encrypted cloud sync only if you choose."], ["What does the free audit include?", "Two engineers spend a day on your floor and report the three best automation opportunities, with payback estimates."]]} /></div></L.Section>
      <L.Contact title={"Book a free automation audit"} sub={"Two engineers spend a day on your floor and map the three automation opportunities with the best return, with payback estimates."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "solution", "label": "Interested in", "type": "select", "half": true, "options": ["Robotic cells", "PLC & SCADA", "Machine vision", "Intralogistics", "Not sure yet"]}]} submit={"Book my audit"} success={"Audit requested. A solutions engineer will call within one working day to schedule your plant visit."} />
    </L.Root>
  );
}
