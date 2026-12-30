import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Kolor Kustoms — a custom paint and wrap shop in Mayapuri, New Delhi. Realistic one-page site: services with
   starting prices, recent work, the quote process and a quote form. Abril Fatface + Outfit, white and violet. */

const p = getPhotos("auto-workshop-08");
const L = realLanding({
  name: "Kolor Kustoms",
  sub: "Custom paint & wraps · Delhi",
  links: [{ label: "Services", href: "#services" }, { label: "Our work", href: "#work" }, { label: "Process", href: "#process" }, { label: "FAQ", href: "#faq" }],
  cta: "Get a quote",
  head: "font-abril",
  body: "font-outfit",
  colors: { ac: "#6d28d9", acDark: "#5b21b6", ink: "#17131f", bg: "#ffffff", soft: "#f4f0fb", dark: "#17131f" },
  radius: "12px",
  button: "999px",
  phone: "+91 98110 77099",
  whatsapp: true,
  address: "B-48, Mayapuri Industrial Area Phase II, New Delhi 110064",
  hours: [["Mon – Sat", "10 am – 7 pm"], ["Colour consultations", "By appointment"]],
  email: "booth@kolorkustoms.in",
  legal: "Kolor Kustoms",
});

const services = [
  { title: "Full respray", text: "Panels off, primed and block-sanded, three coats of clear, wet-sanded.", price: "from ₹65,000 · 7–12 days", photo: p.s.paint },
  { title: "Candy & colour-shift", text: "Translucent candy layers and pearls that change with the light.", price: "from ₹1,25,000", photo: p.s.oil },
  { title: "Vinyl wraps", text: "Gloss, satin, matte or chrome. Protects the paint and comes off cleanly.", price: "from ₹65,000 · 3–4 days", photo: p.gallery[1] },
  { title: "Custom graphics", text: "Livery, hand-pulled pinstripes and airbrush art.", price: "from ₹18,000", photo: p.gallery[5] },
  { title: "Colour-matched repair", text: "Scratches and dents blended so you can't see where the repair ends.", price: "from ₹6,500 / panel", photo: p.gallery[4] },
  { title: "Colour consultation", text: "See real samples in the mixing room and choose a finish. Bikes welcome too.", price: "By appointment", photo: p.about },
];

export default function AutoWorkshop08() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Custom paint & wraps · Mayapuri, New Delhi"
        title="Any colour you can imagine, sprayed properly."
        text="Resprays, candy and colour-shift finishes, vinyl wraps and graphics. Send photos and your idea, and get a digital mock-up and fixed quote within 48 hours."
        photos={[p.hero, p.gallery[0], p.gallery[3]]}
        actions={<><L.Btn href="#contact">Get a quote</L.Btn><L.Btn href={L.wa} kind="outline">WhatsApp photos</L.Btn></>}
        tone="soft"
      />
      <L.Facts items={[["Mock-up in 48 hours", "With a fixed quote"], ["Test panel first", "Approve the colour in daylight"], ["2,400+ colours", "Mixed in-house"]]} />
      <L.Section id="services" tone="white">
        <L.H2 sub="Starting prices for a hatchback.">Services</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="work" tone="soft">
        <L.H2>Recent work</L.H2>
        <div className="mt-10"><L.Cards cols={4} aspect="aspect-[4/5]" items={[{ title: "Yellow vintage coupé", text: "Full respray", photo: p.s.paint }, { title: "Liquid black", text: "Gloss clear and correction", photo: p.gallery[0] }, { title: "Yellow custom build", text: "Graphics & livery", photo: p.gallery[5] }, { title: "Candy red", text: "Candy over metallic base", photo: p.gallery[3] }]} /></div>
      </L.Section>
      <L.Section id="process" tone="white">
        <L.H2>From idea to booth</L.H2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["Send photos", "Your car and your colour idea, on WhatsApp or the form."], ["Mock-up & quote", "A digital mock-up and fixed price within 48 hours."], ["Test panel", "We spray a sample and show it to you in daylight."], ["Into the booth", "Downdraft booth, then polish and handover."]].map(([h, x], i) => <li key={h} className="rounded-[12px] border border-black/10 p-6"><span className="font-abril text-3xl text-[#6d28d9]">{i + 1}</span><p className="mt-2 font-semibold">{h}</p><p className="mt-1 text-sm opacity-75">{x}</p></li>)}
        </ol>
      </L.Section>
      <L.Section tone="soft">
        <L.Split photo={p.tall}>
          <L.H2>The people behind the gun</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Kabir Malhotra paints; Simran Kaur runs the mixing room, matching colours toner by toner on the scale. Together they&apos;ve turned silver hatchbacks purple and matched twenty-year-old factory colours.</p>
          <div className="mt-8 max-w-xl"><L.Team items={[{ name: "Kabir Malhotra", role: "Founder · painter", photo: p.team[0] }, { name: "Simran Kaur", role: "Colour matching", photo: p.team[2] }]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What customers say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Took my silver hatch to a colour-shift purple. People stop me at signals now.", "Aditi"], ["Matched a 20-year-old factory colour perfectly. You can't see where the repair ends.", "Karan"], ["Matte black on the bike tank and fenders. Flawless finish.", "Sid"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Respray or wrap?", "A respray is permanent and the deepest finish; a wrap is reversible and protects the paint."], ["Do I need to update my RC after a colour change?", "Yes, a permanent colour change must be recorded. We'll explain the steps."], ["How is payment taken?", "30% when you approve the mock-up, 40% when the car goes into the booth, and the balance on delivery."], ["How long will you keep my car?", "From 3–4 days for a wrap to 7–14 days for a respray or candy."]]} /></div>
      </L.Section>
      <L.Contact
        title="Get a quote"
        sub="Tell us the car and your idea. We'll reply with a mock-up and a fixed quote within 48 hours."
        fields={[...nameFields, { name: "car", label: "Car or bike", type: "text", half: true }, { name: "service", label: "Service", type: "select", options: services.map((s) => s.title), half: true }, { name: "idea", label: "Colour idea", type: "textarea", rows: 3 }]}
        submit="Request a quote"
        success="Thanks. Your mock-up and quote will follow within 48 hours."
      />
    </L.Root>
  );
}
