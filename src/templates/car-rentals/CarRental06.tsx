import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* SUV Trails — 4×4 self-drive rigs and mapped routes from a Manali base camp. Realistic one-page site:
   the rigs with specs and day rates, graded routes, trail prep, reviews, FAQ and a booking form. Teko + Rubik, rust. */

const p = getPhotos("car-rental-06");
const L = realLanding({
  name: "SUV Trails",
  sub: "4×4 rentals · Manali",
  links: [{ label: "Rigs", href: "#rigs" }, { label: "Routes", href: "#routes" }, { label: "Prep", href: "#prep" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a rig",
  head: "font-teko uppercase tracking-wide",
  body: "font-rubik",
  colors: { ac: "#b5541c", acDark: "#934215", ink: "#1f1d1a", bg: "#ffffff", soft: "#f5f1ea", dark: "#1f1d1a" },
  radius: "4px",
  button: "4px",
  phone: "+91 1902 252 525",
  whatsapp: true,
  address: "Old Manali Road, Manali, Himachal Pradesh 175131",
  hours: [["Season", "Mid-May to October"], ["Base camp yard", "6 am – 8 pm"], ["Recovery line", "24 hours in season"]],
  email: "basecamp@suvtrails.in",
  legal: "SUV Trails",
});

export default function CarRental06() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Manali base camp · mid-May to October"
        title="Where the tarmac ends."
        text="Trail-ready 4×4s with lockers, low range and recovery gear, plus mapped routes and a trail briefing for everyone."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Book a rig</L.Btn><L.Btn href="#routes" kind="light">See routes</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="rigs" tone="white">
        <L.H2 sub="Per day, self-drive. Every rig carries recovery gear and a satellite messenger.">The rigs</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Short-wheelbase 4×4", text: "252 mm clearance · 760 mm wading · lockers front & rear · 4 seats", price: "₹9,500/day", photo: p.gallery[0] },
          { title: "Long-wheelbase 4×4", text: "232 mm clearance · 760 mm wading · low range · 5 seats", price: "₹8,200/day", photo: p.tall },
          { title: "Seven-seat 4×4 SUV", text: "215 mm clearance · 700 mm wading · rear diff lock · 7 seats", price: "₹11,500/day", photo: p.gallery[3] },
        ]} /></div>
      </L.Section>
      <L.Section id="routes" tone="soft">
        <L.H2 sub="GPX file and fuel-stop list included.">Mapped routes</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["Spiti circuit", "1,050 km · 9 days · highest 4,590 m", "Hard"], ["Zanskar valley", "820 km · 7 days · highest 5,090 m", "Hard"], ["Western Ghats", "640 km · 5 days · highest 1,650 m", "Moderate"], ["Rann of Kutch", "720 km · 4 days · flat salt desert", "Easy"]]} /></div>
      </L.Section>
      <L.Section id="prep" tone="white">
        <L.Split photo={p.gallery[2]} flip>
          <L.H2>Before you set off</L.H2>
          <div className="mt-6"><L.Ticks items={["48-point trail check: full underbody inspection and fresh fluids", "Recovery on call: five bases from Manali to Kaza, about 3 hours to reach you", "Trail briefing: 45 minutes with a lead driver on low range and recovery"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From the trail</L.H2>
        <div className="mt-10"><L.Reviews items={[["The briefing made the river crossings in Pin Valley far less scary.", "Arnav, Delhi"], ["Rig was spotless underneath and the GPX file was spot on.", "Tenzin, Dharamshala"], ["Had a puncture past Kaza. Recovery reached us in under three hours.", "Pooja, Chandigarh"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Field questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need off-road experience?", "Not for Easy or Moderate routes. For Hard routes we ask for a 2-hour 4×4 briefing at our yard before you set off."], ["What recovery gear is in the car?", "Recovery straps, a shovel, a tyre inflator, a full-size spare and a satellite messenger."], ["What if I break down in the mountains?", "Our recovery partners cover Himachal, Ladakh and Uttarakhand. Response time is usually under six hours."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a rig"
        sub="4×4 experience isn't required; the briefing is. Base camp calls to confirm."
        fields={[...nameFields, { name: "route", label: "Route", type: "select", options: ["Spiti circuit", "Zanskar valley", "Western Ghats", "Rann of Kutch", "My own route"], half: true }, { name: "date", label: "Start date", type: "date", half: true }]}
        submit="Lock it in"
        success="Roger that. Base camp will call to confirm your rig and briefing slot."
      />
    </L.Root>
  );
}
