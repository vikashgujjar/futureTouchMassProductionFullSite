import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Pixel & Pine — a design studio in Bengaluru. Realistic one-page site: services, starting prices, sprint process, client feedback, FAQ and a project form. Bricolage Grotesque and Space Grotesk, blue. */

const p = getPhotos("professional-08");
const L = realLanding({
  name: "Pixel & Pine",
  sub: "Design studio · Indiranagar, Bengaluru",
  links: [{ label: "Services", href: "#services" }, { label: "Prices", href: "#prices" }, { label: "Process", href: "#process" }, { label: "FAQ", href: "#faq" }],
  cta: "Start a project",
  head: "font-bricolage font-bold",
  body: "font-space-grotesk",
  colors: { ac: "#1d4ed8", acDark: "#1840ad", ink: "#111111", bg: "#ffffff", soft: "#f2f4f8", dark: "#111111", onAc: "#ffffff" },
  radius: "20px",
  button: "999px",
  phone: "+91 80 4718 2290",
  address: "12th Main, Indiranagar, Bengaluru 560038",
  hours: [["Studio", "Mon – Fri, 10 am – 7 pm"], ["Replies", "Within 2 working days"], ["Booking", "Projects for next quarter"]],
  email: "hello@pixelandpine.studio",
  legal: "Pixel & Pine Design Studio",
});

export default function Professional08() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Pixel & Pine · Indiranagar, Bengaluru"} title={"Identity, websites and campaigns for consumer brands."} text={"A 14-person studio. Brand identities from ₹6 lakh and websites from ₹12 lakh, made in weekly sprints."} photos={[p.gallery[0]]} actions={<><L.Btn href="#contact">{"Start a project"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the studio"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"What we do"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Brand identity", text: "Strategy, naming, identity systems and guidelines.", meta: "from ₹6 lakh", photo: p.gallery[0] }, { title: "Websites", text: "Websites, Shopify stores, product UI and design systems.", meta: "from ₹12 lakh", photo: p.gallery[4] }, { title: "Campaigns", text: "Concepts, art direction, social and outdoor.", meta: "On brief", photo: p.gallery[5] }, { title: "Motion", text: "Logo animation, explainers and social video.", meta: "On brief", photo: p.gallery[3] }]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft"><L.H2 sub={"GST extra. We keep two slots each quarter for early-stage founders, with flexible payment terms."}>{"Starting prices"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Brand identity", "Strategy, naming, identity system and guidelines", "from ₹6 lakh"], ["Website", "Design and build, Shopify stores and design systems", "from ₹12 lakh"], ["Campaigns", "Concepts, art direction, social and outdoor", "On brief"], ["Retainer", "Ongoing design, reports, tests and tweaks", "from ₹2.5 lakh / month"]]} /></div><div className="mt-14"><L.H2>{"Recent work"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Client"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Project"}</th><th scope="col" className="px-4 py-3 font-semibold">{"What we made"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Kulfi Collective"}</th><td className="px-4 py-3 opacity-80">{"Brand identity"}</td><td className="px-4 py-3 opacity-80">{"Hand-lettered logotype and packaging for 24 flavours"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Leafline Studio"}</th><td className="px-4 py-3 opacity-80">{"Website"}</td><td className="px-4 py-3 opacity-80">{"A plant-care subscription store"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Tint Paints"}</th><td className="px-4 py-3 opacity-80">{"Campaign"}</td><td className="px-4 py-3 opacity-80">{"A colour-naming contest"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Moodboard Mag"}</th><td className="px-4 py-3 opacity-80">{"Editorial design"}</td><td className="px-4 py-3 opacity-80">{"A quarterly print magazine and its digital edition"}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="process" tone="white"><L.H2>{"How we work"}</L.H2><div className="mt-8"><L.Ticks cols items={["Sprint 0 · Discover: Workshops, audits and a one-page brief we both sign.", "Sprints 1–2 · Make: Design and build in weekly demos. No big reveal.", "Sprint 3 · Launch: Testing, launch day and handover.", "After · Grow: Monthly reports, tests and tweaks on retainer."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["Weekly demos meant there were no surprises at launch.", "Founder, plant-care brand"], ["They understood our product better after one workshop than our last agency did in a year.", "Marketing head, paint company"], ["The packaging made people pick us up off the shelf.", "Co-founder, ice-cream brand"]]} /></div><div className="mt-14"><L.H2>{"The humans"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Nisha Rao", role: "Founder & creative director", photo: p.team[0] }, { name: "Diya Kapoor", role: "Design lead", photo: p.team[1] }, { name: "Sameer Joshi", role: "Tech lead", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What's your minimum budget?", "Projects start at ₹6 lakh for a brand identity and ₹12 lakh for a website. Retainers start at ₹2.5 lakh a month."], ["Do you work with startups?", "Yes. We keep two slots each quarter for early-stage founders, with flexible payment terms."], ["How long does a website take?", "Usually 8 to 12 weeks from kickoff to launch, depending on content and integrations."], ["Will we see work in progress?", "Every week. We design and build in sprints with a weekly demo, so there's no big reveal."]]} /></div></L.Section>
      <L.Contact title={"Got a brave idea?"} sub={"Tell us about it. Nisha replies personally within two working days, even if it's a no."} fields={[...nameFields, {"name": "need", "label": "I need", "type": "select", "half": true, "options": ["Brand identity", "A website", "A campaign", "Motion", "All of it"]}, {"name": "budget", "label": "Budget", "type": "select", "half": true, "options": ["₹6 – 12 lakh", "₹12 – 25 lakh", "₹25 lakh +"]}]} submit={"Send it"} success={"Got it! Nisha will reply personally within two working days."} />
    </L.Root>
  );
}
