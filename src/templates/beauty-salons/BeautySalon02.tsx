import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Bloom & Bare — a natural hair and skin studio in Indiranagar. Realistic one-page site: priced services, the
   ingredients policy, the team, reviews and booking. Marcellus + Mulish, warm clay and cream. */

const p = getPhotos("beauty-salon-02");
const L = realLanding({
  name: "Bloom & Bare",
  sub: "Natural hair & skin studio",
  links: [{ label: "Services", href: "#services" }, { label: "About", href: "#about" }, { label: "Team", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Book now",
  head: "font-marcellus",
  body: "font-mulish",
  colors: { ac: "#a85a3c", acDark: "#8a4830", ink: "#2a211c", bg: "#fbf7f2", soft: "#f3e9df", dark: "#2a211c" },
  radius: "14px",
  button: "999px",
  phone: "+91 80 4123 7788",
  whatsapp: true,
  address: "12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
  hours: [["Wednesday – Monday", "10 am – 7 pm"], ["Tuesday", "Closed"]],
  email: "hello@bloomandbare.in",
  legal: "Bloom & Bare Studio LLP",
});

const services = [
  { name: "Botanical Cut", text: "A slow dry cut that follows your natural fall, with a hibiscus rinse.", price: "₹2,200", meta: "90 min", photo: p.s.hair },
  { name: "Plant Gloss Colour", text: "Ammonia-free tints and herbal glosses for soft, lived-in tone.", price: "₹4,800", meta: "2 – 2½ hrs", photo: p.s.color },
  { name: "Clean Facial", text: "Cold-pressed oils, gua sha and a clay mask mixed fresh.", price: "₹3,400", meta: "75 min", photo: p.s.skin },
  { name: "Rose & Oud Massage", text: "Seventy minutes of warm-oil bodywork, at medium pressure.", price: "₹4,200", meta: "70 min", photo: p.s.spa },
];
const addOns: [string, string, string][] = [["Scalp oiling", "20 min", "₹800"], ["Hand & foot balm", "30 min", "₹1,200"], ["Brow threading", "15 min", "₹350"], ["Hibiscus hair mask", "25 min", "₹950"], ["Under-eye cooling pads", "15 min", "₹600"], ["Gua sha lesson", "20 min", "₹700"]];

export default function BeautySalon02() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Natural hair & skin salon · Indiranagar, Bengaluru"
        title="Haircuts, colour and facials with natural ingredients."
        text="House-made oils, rinses and masks, ammonia-free colour and no hard sell. Open Wednesday to Monday."
        photos={[p.hero, p.s.skin, p.gallery[2]]}
        actions={<><L.Btn href="#contact">Book an appointment</L.Btn><L.Btn href="#services" kind="outline">Prices</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="Prices include GST.">Services & prices</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={services.map((s) => ({ title: s.name, text: s.text, price: s.price, meta: s.meta, photo: s.photo }))} /></div>
        <div className="mt-12 max-w-2xl"><L.PriceList title="Add-ons" items={addOns} note="Add-ons can be booked on their own or with any service." /></div>
      </L.Section>
      <L.Section id="about" tone="soft">
        <L.Split photo={p.about}>
          <L.H2>From a balcony garden to 12th Main</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Meera Krishnan began mixing hibiscus rinses and aloe masks for friends in 2016. Our studio opened in 2021, with a terrace where we grow aloe and tulsi.</p>
          <div className="mt-6"><L.Ticks cols items={["Vegan, cruelty-free products", "No parabens or sulphates", "Patch test before every colour", "Refill bar for products"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section id="team" tone="white">
        <L.H2>Meet the team</L.H2>
        <div className="mt-10"><L.Team round items={[{ name: "Meera Krishnan", role: "Founder, colour", photo: p.team[0] }, { name: "Tanvi Rao", role: "Senior stylist, curls", photo: p.team[1] }, { name: "Lakshmi Iyer", role: "Skin therapist", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>What our guests say</L.H2>
        <div className="mt-10"><L.Reviews items={[["The only salon where I've fallen asleep during a haircut. My curls have never looked healthier.", "Ritika S."], ["Finally a colour that doesn't smell like chemicals. The plant gloss gave me the softest brunette.", "Ankita M."], ["The rose & oud massage is the reset I book every month now.", "Farah K."]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How do I book?", "With the form below, on WhatsApp or by phone. We confirm every booking on WhatsApp within the hour."], ["What is your cancellation policy?", "Free up to 24 hours before. Later changes are charged at 50%."], ["Do I need a patch test?", "Yes, for every colour service, at least 48 hours before. It takes five minutes."], ["Can I book while pregnant?", "Yes, from the second trimester, with our pregnancy-safe massage."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Book an appointment"
        sub="Send a request and we'll confirm on WhatsApp within the hour, during studio hours."
        fields={[...nameFields, { name: "service", label: "Service", type: "select", options: [...services.map((s) => s.name), "Not sure yet"], half: true }, { name: "date", label: "Preferred date", type: "date", required: true, half: true }, { name: "notes", label: "Allergies or anything else (optional)", type: "textarea", rows: 3 }]}
        submit="Request appointment"
        success="We'll confirm your appointment on WhatsApp shortly."
      />
    </L.Root>
  );
}
