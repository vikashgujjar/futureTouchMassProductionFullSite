import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Rang Mahal Textiles — a handloom cloth shop in Manek Chowk, Ahmedabad. Realistic one-page site: per-metre prices,
   trade discounts, swatch books, custom colourways and a quote form. Newsreader + Plus Jakarta Sans, indigo. */

const p = getPhotos("boutique-10");
const L = realLanding({
  name: "Rang Mahal Textiles",
  sub: "Handloom cloth · Manek Chowk, Ahmedabad",
  links: [{ label: "Prices", href: "#prices" }, { label: "Trade", href: "#trade" }, { label: "Swatches", href: "#swatches" }, { label: "FAQ", href: "#faq" }],
  cta: "Get a quote",
  head: "font-newsreader font-semibold",
  body: "font-jakarta",
  colors: { ac: "#1f3b6e", acDark: "#162b52", ink: "#1a1d24", bg: "#ffffff", soft: "#eff2f7", dark: "#1a1d24" },
  radius: "6px",
  button: "6px",
  phone: "+91 79 2214 3958",
  whatsapp: true,
  address: "Manek Chowk, Old City, Ahmedabad 380001",
  hours: [["Mon – Sat", "10 am – 8 pm"], ["Sunday", "Closed"], ["Trade desk", "Replies within 1 working day"]],
  email: "trade@rangmahaltextiles.in",
  legal: "Rang Mahal Textiles",
  header: "dark",
});

export default function Boutique10() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Manek Chowk, Ahmedabad"
        title="Handloom fabric by the metre, and in bulk."
        text="Ikat, ajrakh, bandhani, khadi and patola, bought straight from the looms. Cut from one metre at our counter, with trade prices for designers and boutiques from 50 metres."
        photos={[p.hero, p.gallery[1], p.gallery[4]]}
        actions={<><L.Btn href="#contact">Get a trade quote</L.Btn><L.Btn href={L.wa} kind="outline">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="prices" tone="white">
        <L.H2 sub="Per metre, GST included. Minimum cut is one metre.">Today&apos;s prices</L.H2>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <L.PriceList items={[["Ikat", "Pochampally, Telangana", "₹680/m"], ["Ajrakh", "Kutch, Gujarat", "₹540/m"], ["Bandhani", "Jamnagar, Gujarat", "₹420/m"]]} />
          <L.PriceList items={[["Khadi", "Ponduru, Andhra", "₹380/m"], ["Patola", "Rajkot, Gujarat", "₹2,400/m"], ["Ready sarees", "All regions", "from ₹2,900"]]} />
        </div>
      </L.Section>
      <L.Section id="trade" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Trade prices</L.H2><div className="mt-6"><L.PriceList items={[["From 50 metres", "Mixed weaves count together", "12% off"], ["From 200 metres", "", "20% off"], ["From 500 metres", "", "Quoted"]]} note="In-stock weaves ship in 5 days." /></div></div>
          <div><L.H2>Custom colourways</L.H2><p className="mt-5 text-lg leading-relaxed opacity-80">Need a weave in your own colours? Our weavers can dye and weave to order in 4–6 weeks. We take a 50% advance before dyeing and the balance before dispatch.</p></div>
        </div>
      </L.Section>
      <L.Section id="swatches" tone="white">
        <L.Split photo={p.gallery[2]}>
          <L.H2>Start with a swatch book</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Choose up to 12 weaves and we&apos;ll post you a swatch card for ₹600, refunded on your first bulk order.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Where our cloth comes from</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[
          { title: "Kutch & Jamnagar", text: "Ajrakh block prints and bandhani tie-dye.", photo: p.gallery[0] },
          { title: "Rajkot", text: "Single and double ikat patola.", photo: p.gallery[5] },
          { title: "Pochampally & Ponduru", text: "Ikat cotton and fine hand-spun khadi.", photo: p.gallery[3] },
        ]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Are your weaves handloom?", "Every bolt. We don't stock power-loom copies, and every tag names its village."], ["Can I return cloth?", "Cut cloth can't be returned unless faulty. Ready sarees can be returned unworn within 7 days."], ["Do you ship?", "Yes, across India in 3–6 working days, folded in cotton bags."], ["Where should I park?", "At the edge of Manek Chowk market; it's a short walk."]]} /></div>
      </L.Section>
      <L.Contact
        title="Get a trade quote"
        sub="Tell us the weaves and metres you need. We reply within one working day."
        fields={[...nameFields, { name: "weave", label: "Weave", type: "select", options: ["Ikat", "Ajrakh", "Bandhani", "Khadi", "Patola", "Mixed"], half: true }, { name: "metres", label: "Metres", type: "number", half: true }]}
        submit="Send enquiry"
        success="Thank you. Our trade desk will reply within one working day."
      />
    </L.Root>
  );
}
