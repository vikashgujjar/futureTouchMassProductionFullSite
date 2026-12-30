import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Petite Pastel — a children's clothing shop on Velachery Main Road, Chennai. Realistic one-page site: shop by age,
   gift boxes with prices, the size guide, the shop's promises and a visit form. Fredoka + Nunito, teal. */

const p = getPhotos("boutique-08");
const L = realLanding({
  name: "Petite Pastel",
  sub: "Kids' clothing · Velachery, Chennai",
  links: [{ label: "Shop", href: "#shop" }, { label: "Gift boxes", href: "#gifts" }, { label: "Sizes", href: "#sizes" }, { label: "FAQ", href: "#faq" }],
  cta: "Plan a visit",
  head: "font-fredoka font-semibold",
  body: "font-nunito",
  colors: { ac: "#0f7f82", acDark: "#0b6466", ink: "#263238", bg: "#ffffff", soft: "#eef8f7", dark: "#263238" },
  radius: "20px",
  button: "999px",
  phone: "+91 44 4222 3344",
  whatsapp: true,
  address: "Shop 6, Velachery Main Road, Velachery, Chennai 600042",
  hours: [["Every day", "10:30 am – 9 pm"], ["Quiet hour", "Weekdays, 10:30 – 11:30 am"], ["Play-and-shop", "Bookable any day"]],
  email: "hello@petitepastel.in",
  legal: "Petite Pastel",
});

export default function Boutique08() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Children's clothing · Velachery, Chennai"
        title="Organic cotton clothes for newborns to eight-year-olds."
        text="Onesies, rompers, dresses and play clothes made in Tiruppur, with nickel-free snaps and tag-free necklines. Open every day, with a play corner for little ones."
        photo={p.hero}
        actions={<><L.Btn href="#shop">Shop by age</L.Btn><L.Btn href={L.wa} kind="light">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="shop" tone="white">
        <L.H2 sub="Choose by height, not age. Between sizes? Size up.">Shop by age</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Newborn & baby", text: "Onesies, swaddles, sleep suits, caps and booties.", meta: "0–12 months", photo: p.gallery[2] },
          { title: "Toddlers", text: "Rompers, play sets and easy-on dresses.", meta: "1–4 years", photo: p.gallery[5] },
          { title: "Big kids", text: "Shorts, tees, dresses and fleece jackets.", meta: "5–8 years", photo: p.gallery[3] },
        ]} /></div>
      </L.Section>
      <L.Section id="gifts" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Gift boxes</L.H2><div className="mt-6"><L.PriceList items={[["Hello, baby!", "For newborns", "₹2,499"], ["First birthday", "Outfit and keepsakes", "₹3,299"], ["Big sibling", "For the older one", "₹2,899"]]} note="Wrapped by hand with a ribbon and your card. Free size exchanges." /></div></div>
          <div id="sizes"><L.H2>Size guide</L.H2><div className="mt-6"><L.PriceList items={[["0–6 m", "Up to 67 cm", ""], ["6–12 m", "67–76 cm", ""], ["1–2 y", "76–92 cm", ""], ["3–4 y", "92–104 cm", ""], ["5–6 y", "104–116 cm", ""], ["7–8 y", "116–128 cm", ""]]} /></div></div>
        </div>
      </L.Section>
      <L.Section tone="white">
        <L.Split photo={p.about} flip>
          <L.H2>Shopping with little ones, made easier</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Our shop has a play corner, a changing table and a pram-friendly entrance. Every weekday from 10:30 to 11:30 am is a quiet hour with no music. Play-and-shop visits are free.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Our promise</L.H2>
        <div className="mt-8"><L.Ticks cols items={["Organic cotton", "Azo-free dyes", "Nickel-free, pull-tested snaps", "Tag-free necklines", "Free size exchanges within 7 days", "Made in Tiruppur"]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From parents</L.H2>
        <div className="mt-10"><L.Reviews items={[["The organic cotton rompers survived 50 washes and still look new.", "Sneha, mum of 2"], ["The gift box arrived beautifully wrapped. The new parents loved it.", "Arjun, uncle"], ["Snap buttons that actually line up at 3 a.m. Thank you!", "Kavya, new mum"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How do I pick a size?", "Go by height, not age. Between sizes? Size up."], ["Do your clothes shrink?", "Very little; our cotton is pre-washed. Wash cold and dry in shade."], ["Can I exchange a size?", "Yes, free, within 7 days, unworn with tags."], ["How fast is delivery?", "3–6 working days across India; same day in Chennai if ordered by 2 pm."]]} /></div>
      </L.Section>
      <L.Contact
        title="Plan a play-and-shop visit"
        sub="Tell us when you're coming and the children's ages. Visits are free."
        fields={[...nameFields, { name: "date", label: "Day", type: "date", half: true }, { name: "age", label: "Child's age", type: "select", options: ["0–12 months", "1–4 years", "5–8 years", "Buying a gift"], half: true }]}
        submit="Send"
        success="Thank you. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
