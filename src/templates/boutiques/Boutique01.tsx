import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Noor Couture — a couture atelier in Lodhi Colony Market, New Delhi. Realistic one-page site: what they make with
   starting prices, how an order works, the founder and an appointment form. Playfair + Manrope, black and soft gold. */

const p = getPhotos("boutique-01");
const L = realLanding({
  name: "Noor Couture",
  sub: "Couture atelier · New Delhi",
  links: [{ label: "Collections", href: "#collections" }, { label: "Prices", href: "#prices" }, { label: "Atelier", href: "#atelier" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a consultation",
  head: "font-playfair",
  body: "font-manrope",
  colors: { ac: "#1c1917", acDark: "#000000", ink: "#1c1917", bg: "#ffffff", soft: "#f5f0e8", dark: "#1c1917" },
  radius: "2px",
  button: "2px",
  phone: "+91 11 4150 2626",
  whatsapp: true,
  address: "18 Lodhi Colony Market, New Delhi 110003",
  hours: [["Tue – Sun", "11 am – 7 pm"], ["Monday", "Closed"], ["Home fittings", "Delhi NCR, by appointment"]],
  email: "atelier@noorcouture.in",
  legal: "Noor Couture",
});

const pieces = [
  { title: "Bridal couture", text: "Hand-beaded lehengas and ivory alternatives, over three fittings.", price: "From ₹4,50,000", meta: "12–16 weeks", photo: p.s.bridal },
  { title: "Evening & occasion", text: "Gowns and saree-gowns for receptions and parties.", price: "From ₹1,40,000", meta: "6–8 weeks", photo: p.s.dresses },
  { title: "Festive anarkalis", text: "Floor-length anarkalis with hand embroidery.", price: "From ₹1,60,000", meta: "6 weeks", photo: p.s.ethnic },
];

export default function Boutique01() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Couture atelier · Lodhi Colony Market"
        title="Made-to-measure bridal and occasion wear."
        text="Lehengas, gowns and anarkalis, sketched for you, embroidered by hand and fitted two or three times. Your first consultation is complimentary."
        photos={[p.tall]}
        actions={<><L.Btn href="#contact">Book a consultation</L.Btn><L.Btn href={L.wa} kind="outline">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="collections" tone="white">
        <L.H2 sub="Starting prices. Every piece is quoted after your consultation.">What we make</L.H2>
        <div className="mt-10"><L.Cards items={pieces} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Prices</L.H2><div className="mt-6"><L.PriceList items={[["Bridal couture", "12–16 weeks · 3 fittings", "from ₹4,50,000"], ["Evening & occasion", "6–8 weeks · 2 fittings", "from ₹1,40,000"], ["Festive anarkalis", "6 weeks · 2 fittings", "from ₹1,60,000"], ["Trousseau edit", "5 pieces · 10–14 weeks", "from ₹3,00,000"], ["Bespoke from your reference", "8–16 weeks", "Quoted"]]} note="50% advance before fabric is cut, balance before the final fitting." /></div></div>
          <div><L.H2>How an order works</L.H2><div className="mt-6"><L.Ticks items={["A two-hour consultation with our designer", "A sketch, fabric samples and a written quote", "Two or three fittings, at the atelier or at home in Delhi NCR", "One free alteration within 30 days", "Insured shipping to the UK, US, UAE and Singapore"]} /></div></div>
        </div>
      </L.Section>
      <L.Section id="atelier" tone="white">
        <L.Split photo={p.team[1]}>
          <L.H2>Noor Siddiqui, founder</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Noor opened the atelier to make clothes slowly: a sketch, a muslin toile and fittings until it&apos;s right. Every piece is embroidered by hand by our karigars upstairs.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From our brides</L.H2>
        <div className="mt-10"><L.Reviews items={[["Three fittings and every one was calm. The lehenga fit like it had always been mine.", "Aanya, married 2026"], ["They reworked my mother's dupatta into my reception outfit. I still can't believe it.", "Ritika, Gurugram"], ["Honest advice on fabric and budget from the very first meeting.", "Mehak, London"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How far ahead should I order?", "Bridal couture takes 12 to 16 weeks. For festive wear, six weeks is usually enough."], ["Can you design from my reference?", "Yes. Bring images, fabric or a family heirloom."], ["What does a consultation cost?", "Your first consultation is complimentary, with no obligation to order."], ["Can I return a couture piece?", "Made-to-order pieces can't be returned, but we'll fix any fault and include one free alteration within 30 days."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a consultation"
        sub="Tell us your date and we'll call to arrange a time."
        fields={[...nameFields, { name: "service", label: "Looking for", type: "select", options: ["Bridal couture", "Evening & occasion", "Festive anarkalis", "Trousseau edit", "Bespoke"], half: true }, { name: "date", label: "Event date", type: "date", half: true }]}
        submit="Request an appointment"
        success="Thank you. We'll call to confirm."
      />
    </L.Root>
  );
}
