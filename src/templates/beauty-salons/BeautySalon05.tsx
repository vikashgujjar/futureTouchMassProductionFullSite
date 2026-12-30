import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Glow Theory — a young hair, skin and nails salon in Khar, open till 10 pm. Realistic one-page site with the full
   menu and combos. Hanken Grotesk, white and violet. */

const p = getPhotos("beauty-salon-05");
const L = realLanding({
  name: "Glow Theory",
  sub: "Hair · Skin · Nails · Khar",
  links: [{ label: "Menu", href: "#menu" }, { label: "Combos", href: "#combos" }, { label: "Team", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Book now",
  head: "font-hanken font-extrabold tracking-[-0.02em]",
  body: "font-hanken",
  colors: { ac: "#6b46d6", acDark: "#5534b3", ink: "#1c1830", bg: "#ffffff", soft: "#f3f0fd", dark: "#1c1830" },
  radius: "18px",
  button: "999px",
  phone: "+91 99300 11223",
  whatsapp: true,
  address: "Shop 7, Linking Road, Khar West, Mumbai 400052",
  hours: [["Every day", "11 am – 10 pm"]],
  email: "hey@glowtheory.in",
  legal: "Glow Theory",
});

const menu: Record<string, [string, string][]> = {
  Hair: [["Wolf / butterfly cut", "₹1,299"], ["Copper glow colour", "₹3,499"], ["Money piece", "₹1,999"], ["Silk press", "₹1,799"], ["Scalp detox", "₹899"]],
  Face: [["Glass skin facial", "₹2,999"], ["Brow lamination", "₹1,499"], ["Lash lift & tint", "₹1,799"], ["Event makeup", "₹2,499"], ["Blackhead clean-up", "₹999"]],
  Nails: [["Chrome nails", "₹1,499"], ["Gel extensions", "₹1,999"], ["Nail art (per nail)", "₹199"], ["Spa pedicure", "₹1,199"], ["Removal & repair", "₹499"]],
};

export default function BeautySalon05() {
  return (
    <L.Root>
      <L.HeroSplit
        tone="soft"
        kicker="Salon in Khar West · open every day till 10 pm"
        title="Hair, skin and nails, after work too."
        text="Facials, colour, cuts and gel nails at prices on the wall. 20% off for students, Monday to Thursday."
        photos={[p.hero, p.s.nails, p.s.skin]}
        actions={<><L.Btn href="#contact">Book now</L.Btn><L.Btn href="#menu" kind="outline">See the menu</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="menu" tone="white">
        <L.H2 sub="Prices include GST.">Menu</L.H2>
        <div className="mt-10"><L.Cards cols={4} aspect="aspect-square" items={[{ title: "Glass Skin Facial", price: "₹2,999", meta: "60 min", photo: p.s.skin }, { title: "Copper Glow Colour", price: "₹3,499", meta: "2½ hrs", photo: p.s.color }, { title: "Chrome Nails", price: "₹1,499", meta: "75 min", photo: p.s.nails }, { title: "Wolf Cut", price: "₹1,299", meta: "60 min", photo: p.s.hair }]} /></div>
        <div className="mt-12 grid gap-12 md:grid-cols-3">{Object.entries(menu).map(([g, items]) => <L.PriceList key={g} title={g} items={items.map(([n, pr]) => [n, undefined, pr])} />)}</div>
      </L.Section>
      <L.Section id="combos" tone="soft">
        <L.H2>Combos</L.H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[["Facial + brows", "Glass skin facial and brow lamination", "₹4,498", "₹3,799"], ["Cut + scalp", "Wolf cut and scalp detox", "₹2,198", "₹1,899"], ["Colour + nails", "Copper glow and chrome nails", "₹4,998", "₹4,299"]].map(([n, d, was, now]) => <div key={n} className="rounded-[18px] bg-white p-6"><p className="text-xl font-bold">{n}</p><p className="mt-1 opacity-70">{d}</p><p className="mt-4"><span className="text-2xl font-bold text-[#6b46d6]">{now}</span> <s className="opacity-50">{was}</s></p></div>)}
        </div>
      </L.Section>
      <L.Section id="team" tone="white">
        <L.H2 sub="Fourteen of us, led by these three.">Our team</L.H2>
        <div className="mt-10"><L.Team round items={[{ name: "Zoya", role: "Nail lead", photo: p.team[0] }, { name: "Ria", role: "Hair & cuts", photo: p.team[1] }, { name: "Mehak", role: "Skin & brows", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>Reviews</L.H2>
        <div className="mt-10"><L.Reviews items={[["Walked in with box-dye orange, walked out copper. Ria didn't judge me once.", "Tanvi K."], ["The glass skin facial really works. My skin looked great for a week.", "Meera S."], ["Open till 10, student prices, and they let my dog nap in the lounge.", "Arjun R."]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do you take walk-ins?", "Yes, but weekends get busy, so booking skips the queue."], ["Do you have a student discount?", "20% off Monday to Thursday with a valid college ID."], ["Can I cancel at the last minute?", "Free up to 24 hours before. Later than that we charge 50%."], ["What is Glow Club?", "₹499 a month: 15% off every visit and first pick of weekend slots."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Book an appointment"
        sub="Book here or on WhatsApp. Walk-ins are welcome."
        fields={[...nameFields, { name: "service", label: "Service", type: "select", options: ["Hair", "Face", "Nails", "Combo"], half: true }, { name: "date", label: "Preferred date", type: "date", required: true, half: true }, { name: "notes", label: "What would you like? (optional)", type: "textarea", rows: 3 }]}
        submit="Request booking"
        success="We'll WhatsApp you shortly to confirm your slot."
      />
    </L.Root>
  );
}
