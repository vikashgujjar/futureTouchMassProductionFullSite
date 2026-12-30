import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Kala Accessories — a fine jewellery and leather salon on Park Street, Kolkata. Realistic one-page site: pieces with
   prices, purity promises, care and buy-back, the people and a viewing form. Bodoni Moda + Josefin Sans, burgundy. */

const p = getPhotos("boutique-07");
const L = realLanding({
  name: "Kala Accessories",
  sub: "Jewellery & leather · Park Street, Kolkata",
  links: [{ label: "Pieces", href: "#pieces" }, { label: "Promises", href: "#promises" }, { label: "Care", href: "#care" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a viewing",
  head: "font-bodoni",
  body: "font-josefin",
  colors: { ac: "#7a2638", acDark: "#5f1d2b", ink: "#1f1a1a", bg: "#ffffff", soft: "#f7f0ef", dark: "#1f1a1a" },
  radius: "0px",
  button: "999px",
  phone: "+91 33 4011 2233",
  whatsapp: true,
  address: "22 Park Street, Kolkata 700016",
  hours: [["Mon – Sat", "11 am – 8 pm"], ["Sunday", "12 – 6 pm"], ["Private viewings", "By appointment"]],
  email: "viewing@kalaaccessories.in",
  legal: "Kala Accessories",
});

export default function Boutique07() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Park Street, Kolkata"
        title="Jewellery explained simply, chosen carefully."
        text="Engagement rings, everyday gold and hand-stitched leather bags. Every gold piece is hallmarked, and larger diamonds come with a lab certificate."
        photos={[p.tall, p.gallery[2], p.gallery[3]]}
        actions={<><L.Btn href="#contact">Book a private viewing</L.Btn><L.Btn href={L.wa} kind="outline">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="pieces" tone="white">
        <L.H2 sub="A few pieces in the salon now. Prices include GST.">In the salon</L.H2>
        <div className="mt-10"><L.Cards cols={4} aspect="aspect-square" items={[
          { title: "Ruby solitaire ring", text: "Engagement & bridal", price: "₹1,12,000", photo: p.gallery[3] },
          { title: "Sapphire drops", text: "Engagement & bridal", price: "₹68,500", photo: p.gallery[5] },
          { title: "Gold hoop trio", text: "Everyday gold", price: "₹42,000", photo: p.gallery[2] },
          { title: "Quilted chain bag", text: "Hand-stitched leather", price: "₹34,000", photo: p.gallery[1] },
        ]} /></div>
      </L.Section>
      <L.Section id="promises" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Our promises</L.H2><div className="mt-6"><L.Ticks items={["Hallmarked 18K and 22K gold", "Lab certificate for diamonds over 0.3 ct", "Free resizing within 60 days", "Free cleaning for life", "Buy-back of Kala gold at 80% of the day's rate"]} /></div></div>
          <div id="care"><L.H2>Caring for your jewellery</L.H2><div className="mt-6"><L.PriceList items={[["Last on, first off", "After perfume, before bed", ""], ["Store apart", "Each piece in its own pouch", ""], ["Annual check", "Free clean and prong check", ""]]} /></div></div>
        </div>
      </L.Section>
      <L.Section tone="white">
        <L.Split photo={p.team[1]}>
          <L.H2>Sharmila Sen, founder</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Sharmila buys every stone herself and will sit with you under the loupe to explain cut, clarity, carat and karat. Our bench jeweller resizes, engraves and repairs in the workshop behind the salon.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From customers</L.H2>
        <div className="mt-10"><L.Reviews items={[["They resized the ring the day after the proposal. No fuss at all.", "Arnab, Kolkata"], ["Sharmila explained everything about the diamond before I paid a rupee.", "Ishita, Kolkata"], ["My leather bag still looks new after two years.", "Paromita, Delhi"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Is your gold hallmarked?", "Every gold piece carries a hallmark showing its purity and a unique ID."], ["Can I return a piece?", "Ready pieces, unworn with tags, within 7 days. Custom and engraved pieces can't be returned."], ["Do you make custom pieces?", "Yes, from a sketch or an heirloom stone. Allow four to six weeks."], ["Do you deliver?", "Same day within Kolkata, insured; elsewhere in India in 3–5 working days."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a private viewing"
        sub="A free one-to-one hour with a tray laid out for you."
        fields={[...nameFields, { name: "looking", label: "Looking for", type: "select", options: ["Engagement & bridal", "Everyday gold", "Leather", "A gift", "Resizing or repair"], half: true }, { name: "date", label: "Preferred day", type: "date", half: true }]}
        submit="Request a viewing"
        success="Thank you. We'll call to confirm."
      />
    </L.Root>
  );
}
