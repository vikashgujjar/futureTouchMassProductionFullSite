import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Ohm & Co. — heritage electricians and lighting makers in Fontainhas, Panaji. Realistic studio one-pager:
   services with starting prices, materials, how a commission works, team and a letter form.
   Newsreader + Hanken Grotesk, deep teal and linen. */

const p = getPhotos("plumber-10");
const L = realLanding({
  name: "Ohm & Co.",
  sub: "Electrical craftsmen · Goa",
  links: [{ label: "Our work", href: "#services" }, { label: "Materials", href: "#materials" }, { label: "Studio", href: "#about" }, { label: "FAQ", href: "#faq" }],
  cta: "Write to us",
  head: "font-newsreader",
  body: "font-hanken",
  colors: { ac: "#155e63", acDark: "#0f474b", ink: "#1f2423", bg: "#f6f3ee", soft: "#ece6dc", dark: "#18302f" },
  radius: "4px",
  button: "4px",
  phone: "+91 832 246 0912",
  address: "House 212, Rua de Ourém, Fontainhas, Panaji, Goa 403001",
  hours: [["Studio visits", "Tue – Sat, 10 am – 6 pm, by appointment"]],
  email: "studio@ohmandco.in",
  legal: "Ohm & Co. Electrical Craftsmen",
});

const services = [
  { title: "Heritage rewiring", text: "Surface-run brass or copper conduit, so old walls are never chased.", price: "from ₹2.8 L", meta: "Typical villa", photo: p.s.wiring },
  { title: "Bespoke lighting", text: "Pendants and sconces in reclaimed teak, spun copper and blown glass.", price: "from ₹18,000", meta: "Per fixture", photo: p.s.lights },
  { title: "Thoughtful panels", text: "Neatly dressed boards with a hand-lettered circuit chart.", price: "from ₹42,000", photo: p.s.panel },
  { title: "Lighting design", text: "Warm-dim schemes planned room by room, verandah to bedroom.", price: "from ₹65,000", meta: "Per house", photo: p.gallery[4] },
  { title: "Lamp restoration", text: "Old lamps and chandeliers rewired, re-plated and made safe.", price: "from ₹3,500", meta: "Per lamp", photo: p.gallery[1] },
];

export default function Plumber10() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Fontainhas, Panaji · Since our first old house"
        title="Electrical work and handmade lighting for Goan homes."
        text="We rewire Portuguese-era houses without chasing a single wall, make fixtures in our own workshop, and restore old lamps. Fixtures ship anywhere in India."
        photos={[p.s.lights, p.tall, p.gallery[4]]}
        actions={<><L.Btn href="#contact">Start a commission</L.Btn><L.Btn href="#services" kind="outline">Our work & prices</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="Each commission starts with a visit and a drawing.">Our work & starting prices</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="materials" tone="soft">
        <L.H2>Materials we use</L.H2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["Switches", "Solid brass toggles in antique, satin or polished finish."], ["Flex", "Cloth-braided twisted flex in linen, rust or graphite."], ["Fittings", "Porcelain ceiling roses and lampholders."], ["Cable", "Low-smoke, zero-halogen copper, sized generously."]].map(([h, x]) => <div key={h} className="border-t-2 border-[#155e63] pt-4"><p className="font-newsreader text-xl">{h}</p><p className="mt-1 text-sm opacity-75">{x}</p></div>)}
        </div>
      </L.Section>
      <L.Section id="about" tone="white">
        <L.Split photo={p.hero}>
          <L.H2>The studio on Rua de Ourém</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Anselm D&apos;Souza spent years rewiring the old houses of Fontainhas, where chasing laterite walls does real damage. So he started running wiring on the surface, in brass conduit set out like joinery. Today a small team works from House 212.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>How a commission works</L.H2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["The visit", "We walk the house, noting every wall and original fitting."], ["The drawing", "Routes and fixtures drawn on the plan for your approval."], ["The work", "Made and fitted by the same small team."], ["Switch-on", "Every circuit tested and certified."]].map(([h, x], i) => <li key={h}><p className="font-newsreader text-3xl text-[#155e63]">{i + 1}</p><p className="mt-1 font-semibold">{h}</p><p className="mt-1 text-sm opacity-75">{x}</p></li>)}
        </ol>
      </L.Section>
      <L.Section tone="white">
        <L.H2>The team</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Anselm D'Souza", role: "Founder & master electrician" }, { name: "Rohan Naik", role: "Workshop: turning & spinning" }, { name: "Francis Fernandes", role: "Site craftsman, heritage rewiring" }]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Will you damage old walls?", "No. Conduit runs on the surface, so original plaster and laterite stay untouched."], ["How long is the wait?", "Wiring commissions usually start within 6–10 weeks of the drawing being approved."], ["How are payments staged?", "30% once the drawing is approved, 40% when work starts, and the balance at switch-on or dispatch."], ["Can you ship outside Goa?", "Fixtures and restored lamps, yes, crated, anywhere in India."]]} /></div>
      </L.Section>
      <L.Contact
        title="Start a commission"
        sub="Write a few lines and, if you can, attach a photograph by email. We reply within a week."
        fields={[...nameFields, { name: "email", label: "Email", type: "email", half: true }, { name: "service", label: "Commission", type: "select", options: services.map((s) => s.title), half: true }, { name: "notes", label: "Tell us about the house or the piece", type: "textarea", rows: 4 }]}
        submit="Send"
        success="Thank you. We'll reply within a week."
      />
    </L.Root>
  );
}
