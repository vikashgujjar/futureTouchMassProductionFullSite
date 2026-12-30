import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Circuit House — home automation in Jubilee Hills, Hyderabad. Realistic one-page site: what we automate,
   packages, how it works, team and a home-visit form. Hanken Grotesk, charcoal and warm amber. */

const p = getPhotos("plumber-06");
const L = realLanding({
  name: "Circuit House",
  sub: "Home automation · Hyderabad",
  links: [{ label: "Services", href: "#services" }, { label: "Packages", href: "#packages" }, { label: "How it works", href: "#how" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a home visit",
  head: "font-hanken font-bold",
  body: "font-hanken",
  colors: { ac: "#d97706", acDark: "#b46305", ink: "#1c1b19", bg: "#faf8f5", soft: "#f2ede5", dark: "#1c1b19" },
  radius: "12px",
  button: "999px",
  phone: "040 4888 1122",
  address: "Plot 22, Road No. 36, Jubilee Hills, Hyderabad 500033",
  hours: [["Experience centre", "Tue – Sun, 10 am – 7 pm"], ["Support line", "Every day, 8 am – 10 pm"]],
  email: "hello@circuithouse.in",
  legal: "Circuit House Automation Pvt. Ltd.",
  header: "dark",
});

const services = [
  { title: "Lighting & scenes", text: "Smart switches in your existing boxes, tunable-white LEDs and one-tap scenes.", price: "from ₹45,000", photo: p.gallery[2] },
  { title: "Climate control", text: "Split ACs and VRV on schedules, limits and geofencing.", price: "from ₹28,000", photo: p.gallery[4] },
  { title: "Security & access", text: "Video doorbells, smart locks, cameras with local recording.", price: "from ₹38,000", photo: p.cta },
  { title: "Structured wiring", text: "Cat-6 to every room, wired mesh Wi-Fi and a tidy rack.", price: "from ₹55,000", photo: p.s.panel },
  { title: "EV & energy", text: "Home EV chargers, solar monitoring and room-by-room energy use.", price: "from ₹32,000", photo: p.gallery[5] },
  { title: "Annual service", text: "Firmware updates, a yearly visit and scene changes.", price: "Optional", photo: p.about },
];

export default function Plumber06() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Home automation · Jubilee Hills, Hyderabad"
        title="Control lights, ACs and locks from one app."
        text="Smart switches fit into your existing boxes, so most homes need no re-plastering. Switches still work by hand, and scenes keep running without the internet."
        photos={[p.gallery[2]]}
        actions={<><L.Btn href="#contact">Book a free home visit</L.Btn><L.Btn href="#packages" kind="outline">See packages</L.Btn></>}
        tone="soft"
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="Starting prices including devices and installation.">What we automate</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="packages" tone="soft">
        <L.H2 sub="Final price fixed after the walkthrough, before anything is drilled.">Packages</L.H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[{ n: "Starter", pr: "₹85,000", d: "2BHK lighting & climate", f: ["12 smart switches", "2 AC controllers", "App & voice setup"] }, { n: "Complete", pr: "₹2.4 L", d: "3BHK full automation", f: ["Lighting, climate & curtains", "Smart lock + video doorbell", "Mesh Wi-Fi & Cat-6", "Scene programming"] }, { n: "Villa", pr: "Custom", d: "Independent homes", f: ["Wired backbone", "Multi-zone audio", "CCTV & perimeter", "Annual service"] }].map((x) => <div key={x.n} className="rounded-[12px] bg-white p-6"><p className="text-xl font-bold">{x.n}</p><p className="text-sm opacity-65">{x.d}</p><p className="mt-3 text-3xl font-bold">{x.pr}</p><div className="mt-5"><L.Ticks items={x.f} /></div></div>)}
        </div>
      </L.Section>
      <L.Section id="how" tone="white">
        <L.Split photo={p.gallery[1]}>
          <L.H2>How it works</L.H2>
          <ol className="mt-6 space-y-4">
            {[["Walkthrough", "A free 45-minute visit to map rooms and switches."], ["Design", "A room-by-room plan with a fixed price."], ["Install", "Smart modules behind your existing switches."], ["Handover", "Scenes, voice control and family access set up, and everyone trained."]].map(([h, x], i) => <li key={h} className="flex gap-4"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#d97706] font-bold text-white">{i + 1}</span><span><b>{h}.</b> <span className="opacity-75">{x}</span></span></li>)}
          </ol>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Our team</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Karthik Reddy", role: "Founder · systems design" }, { name: "Sana Fatima", role: "Scene design & handover" }, { name: "Mahesh Goud", role: "Installation lead" }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What families say</L.H2>
        <div className="mt-10"><L.Reviews items={[["\"Goodnight\" turns off 23 lights, locks the door and sets the AC to 26°. My dad uses it more than I do.", "Ritika & Sameer, Gachibowli"], ["They kept our old switch plates and made them smart. Nobody can tell.", "Farhan Q., Kokapet"], ["The handover session was brilliant. My mother-in-law sets the morning scene by voice.", "Deepa M., Kondapur"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need to rewire my home?", "Rarely. We need a neutral wire at the switch, which we check during the free visit."], ["What if the internet goes down?", "Switches work by hand, and the hub runs scenes and schedules locally."], ["Can I start small?", "Yes. Start with one room and add more later; everything joins the same app."], ["How is payment staged?", "50% on order, 40% when installation is complete, 10% after two weeks of settling in."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a free home visit"
        sub="Or visit the experience centre on Road No. 36, Tuesday to Sunday."
        fields={[...nameFields, { name: "home", label: "Home", type: "select", options: ["2BHK", "3BHK", "4BHK or larger", "Villa", "Under construction"], half: true }, { name: "area", label: "Area", type: "text", half: true }, { name: "notes", label: "What would you like to automate? (optional)", type: "textarea", rows: 3 }]}
        submit="Request a visit"
        success="Thank you. We'll call to fix a time."
      />
    </L.Root>
  );
}
