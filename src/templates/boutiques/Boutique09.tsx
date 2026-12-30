import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Atelier Rue — a French-style clothing boutique in Koregaon Park, Pune. Realistic one-page site: the essentials with
   prices, the collections, private styling, free alterations and a styling form. Abril Fatface + Poppins, forest green. */

const p = getPhotos("boutique-09");
const L = realLanding({
  name: "Atelier Rue",
  sub: "Clothing boutique · Koregaon Park, Pune",
  links: [{ label: "Essentials", href: "#essentials" }, { label: "Collections", href: "#collections" }, { label: "Styling", href: "#styling" }, { label: "FAQ", href: "#faq" }],
  cta: "Book styling",
  head: "font-abril",
  body: "font-poppins",
  colors: { ac: "#2f5d3a", acDark: "#24492d", ink: "#1d2420", bg: "#ffffff", soft: "#f1f4ef", dark: "#1d2420" },
  radius: "4px",
  button: "4px",
  phone: "+91 20 2615 4090",
  whatsapp: true,
  address: "Lane 6, Koregaon Park, Pune 411001",
  hours: [["Tue – Sun", "11 am – 8 pm"], ["Monday", "Closed"], ["Private styling", "Weekday mornings"]],
  email: "bonjour@atelierrue.in",
  legal: "Atelier Rue",
});

export default function Boutique09() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Koregaon Park, Pune"
        title="A few good clothes, worn for years."
        text="The trench, the Breton stripe, the white shirt: French-style essentials cut in Pune, plus small seasonal collections and menswear. Hems and sleeves adjusted free."
        photos={[p.hero, p.gallery[1], p.tall]}
        actions={<><L.Btn href="#essentials">Shop the essentials</L.Btn><L.Btn href="#contact" kind="outline">Book private styling</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="essentials" tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2 sub="Always in stock. Prices include GST.">The essentials</L.H2><div className="mt-6"><L.PriceList items={[["Trench coat", "Cotton gabardine", "₹14,500"], ["Breton stripe top", "Heavy jersey", "₹3,900"], ["White shirt", "Poplin, mother-of-pearl buttons", "₹5,200"], ["Straight trousers", "Wool crepe, high waist", "₹6,800"], ["Ballerinas", "Nappa leather, made in Agra", "₹7,400"]]} /></div></div>
          <div><L.Cards cols={2} aspect="aspect-[3/4]" items={[{ title: "The white shirt", photo: p.s.dresses }, { title: "Camel layers", photo: p.gallery[1] }]} /></div>
        </div>
      </L.Section>
      <L.Section id="collections" tone="soft">
        <L.H2>Four small collections a year</L.H2>
        <div className="mt-8"><L.PriceList items={[["Spring", "Trench coats, stripes and soft cotton shirts", "March"], ["Summer", "Linen dresses and wide trousers", "June"], ["Autumn", "Camel wool, cashmere knits, the perfect blazer", "September"], ["Winter", "Double-faced coats and black tailoring", "December"]]} note="Collections are small and rarely come back." /></div>
      </L.Section>
      <L.Section id="styling" tone="white">
        <L.Split photo={p.team[0]}>
          <L.H2>Private styling</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">On weekday mornings we close the boutique for you: one hour to try everything, with a stylist who&apos;ll tell you honestly what works, and a coffee. It&apos;s free with any purchase, and there&apos;s no charge if you don&apos;t buy.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>With every purchase</L.H2>
        <div className="mt-8"><L.Ticks cols items={["Free hems and sleeve adjustments, about 3 days", "Free shipping over ₹5,000", "Returns within 7 days, unworn with tags", "Reusable garment bag", "French sizing, true to size", "Menswear available"]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From customers</L.H2>
        <div className="mt-10"><L.Reviews items={[["I've worn the trench every monsoon for three years.", "Ananya, Pune"], ["The private styling hour was honest and fun. I left with two pieces I actually wear.", "Kabir, Pune"], ["Free hemming in three days. Every shop should do this.", "Shruti, Mumbai"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How do your sizes run?", "French sizing, true to size. Each piece lists flat measurements in cm."], ["Do you ship across India?", "Yes, free over ₹5,000, in 3–5 working days."], ["Can I return something?", "Unworn with tags within 7 days. Altered pieces can't be returned."], ["Do you alter clothes from elsewhere?", "Not at the moment."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book private styling"
        sub="Pick a weekday morning and we'll confirm on WhatsApp."
        fields={[...nameFields, { name: "date", label: "Preferred weekday", type: "date", half: true }, { name: "for", label: "Styling for", type: "select", options: ["Me", "Him", "Both of us"], half: true }]}
        submit="Request a session"
        success="Merci. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
