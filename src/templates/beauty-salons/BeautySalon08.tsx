import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Nail Society — a nail studio in Koramangala. Realistic one-page site: sets and prices, hygiene, Nail Club, artists.
   Fraunces + Manrope, cream and coral. */

const p = getPhotos("beauty-salon-08");
const L = realLanding({
  name: "Nail Society",
  sub: "Nail studio · Koramangala",
  links: [{ label: "Sets", href: "#sets" }, { label: "Hygiene", href: "#hygiene" }, { label: "Nail Club", href: "#club" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a set",
  head: "font-fraunces font-semibold",
  body: "font-manrope",
  colors: { ac: "#e0573a", acDark: "#c2452b", ink: "#22191a", bg: "#fffaf5", soft: "#fcece4", dark: "#22191a" },
  radius: "16px",
  button: "999px",
  phone: "+91 90081 23456",
  whatsapp: true,
  address: "80 Feet Road, 6th Block, Koramangala, Bengaluru 560095",
  hours: [["Monday – Wednesday", "11 am – 8 pm"], ["Thursday", "11 am – 10 pm"], ["Friday – Sunday", "10 am – 9 pm"]],
  email: "sets@nailsociety.in",
  legal: "Nail Society Studio LLP",
});

const sets: [string, string, string][] = [["Classic gel manicure", "45 min", "₹899"], ["Gel extensions", "90 min", "₹1,899"], ["French revival", "60 min", "₹1,199"], ["Chrome & aura", "75 min", "₹1,499"], ["Hand-painted art", "120 min", "₹2,299"], ["Spa pedicure", "50 min", "₹1,099"]];

export default function BeautySalon08() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Nail studio in Koramangala, Bengaluru"
        title="Nails that last three weeks."
        text="Gel manicures, extensions, chrome and freehand nail art, with sealed tools for every guest."
        photos={[p.hero, p.gallery[0], p.gallery[2]]}
        actions={<><L.Btn href="#contact">Book a set</L.Btn><L.Btn href="#sets" kind="outline">Prices</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="sets" tone="white">
        <L.H2 sub="All sets include cuticle care and a top coat. Prices include GST.">Sets & prices</L.H2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <L.PriceList items={sets.map(([n, t, pr]) => [n, t, pr])} note="Hand-painted art is held with a ₹500 deposit, deducted from your bill." />
          <L.Cards cols={2} aspect="aspect-square" items={[{ title: "Classic gel", photo: p.s.nails }, { title: "Extensions", photo: p.gallery[0] }, { title: "French", photo: p.gallery[1] }, { title: "Nail art", photo: p.gallery[3] }]} />
        </div>
      </L.Section>
      <L.Section id="hygiene" tone="soft">
        <L.Split photo={p.about} flip>
          <L.H2>Clean, every time</L.H2>
          <div className="mt-6"><L.Ticks items={["Tools unsealed in front of you", "Metal tools autoclaved at 134 °C", "Files and buffers are single use", "Waterless manicures, no shared bowls", "Stations disinfected between guests"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section id="club" tone="white">
        <L.H2 sub="Minimum three months, then cancel any time.">Nail Club</L.H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[["Mini", "₹1,499", ["1 gel manicure", "Free cuticle care", "10% off nail art"]], ["Classic", "₹2,699", ["2 gel sets", "1 simple art upgrade", "Priority weekend slots"]], ["Icon", "₹4,499", ["Unlimited refills", "Monthly custom art", "Bring-a-friend pass"]]].map(([n, pr, f]) => <div key={n as string} className="rounded-[16px] border border-[#22191a]/10 p-6"><p className="text-xl font-semibold">{n}</p><p className="mt-2"><span className="text-3xl font-bold">{pr}</span> <span className="opacity-60">/ month</span></p><div className="mt-5"><L.Ticks items={f as string[]} /></div></div>)}
        </div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>Reviews</L.H2>
        <div className="mt-10"><L.Reviews items={[["Chrome aura with a pearl glaze, exactly the picture in my head. Three weeks, zero chips.", "Meghna R."], ["Ira painted tiny marigolds on every nail for my sister's haldi.", "Sanya D."], ["The only studio where I've watched them open a sealed tool pouch.", "Kavya N."]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How long do gel nails last?", "Three to four weeks, depending on the set and how you care for them."], ["Will gel damage my nails?", "Not with proper prep and removal. We never drill the natural nail."], ["Do you take walk-ins?", "Often on weekdays. Weekends are usually booked out."], ["Can I cancel?", "Free up to 24 hours before. Later cancellations are charged 50%."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Book a set"
        sub="Book here, or send your design on WhatsApp."
        fields={[...nameFields, { name: "set", label: "Set", type: "select", options: sets.map(([n]) => n), half: true }, { name: "date", label: "Preferred date", type: "date", required: true, half: true }, { name: "notes", label: "Design ideas (optional)", type: "textarea", rows: 3 }]}
        submit="Request booking"
        success="We'll WhatsApp you shortly to confirm your set."
      />
    </L.Root>
  );
}
