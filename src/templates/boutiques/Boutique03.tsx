import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Thread & Theory — a small-batch streetwear label with a store on Chapel Road, Bandra. Realistic one-page site:
   the current drop with prices, how drops work, the store, a size guide and an alerts form. Archivo Black + Space Grotesk. */

const p = getPhotos("boutique-03");
const L = realLanding({
  name: "Thread & Theory",
  sub: "Streetwear · Bandra, Mumbai",
  links: [{ label: "Drop 017", href: "#drop" }, { label: "How drops work", href: "#how" }, { label: "Store", href: "#store" }, { label: "Sizes", href: "#sizes" }],
  cta: "Drop alerts",
  head: "font-archivo-black uppercase",
  body: "font-space-grotesk",
  colors: { ac: "#2447f5", acDark: "#1a36c4", ink: "#111111", bg: "#ffffff", soft: "#f2f2f0", dark: "#111111" },
  radius: "0px",
  button: "0px",
  phone: "+91 22 2655 0170",
  whatsapp: true,
  address: "7 Chapel Road, Bandra West, Mumbai 400050",
  hours: [["Store, Tue – Sun", "12 – 9 pm"], ["Monday", "Closed"], ["Drops", "Every other Saturday, 6 pm"]],
  email: "drops@threadandtheory.in",
  legal: "Thread & Theory",
  header: "dark",
});

export default function Boutique03() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Drop 017 · Saturday, 6 pm"
        title="Small runs. No restocks."
        text="Tees, hoodies and denim cut and printed in Mumbai, about 200 of each. New drops every other Saturday, online and at our Bandra store at the same moment."
        photos={[p.hero, p.gallery[0], p.gallery[2]]}
        actions={<><L.Btn href="#contact">Get drop alerts</L.Btn><L.Btn href="#drop" kind="outline">See Drop 017</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="drop" tone="white">
        <L.H2 sub="Prices include GST. One of each piece per person.">Drop 017 · Signal</L.H2>
        <div className="mt-10"><L.Cards cols={3} aspect="aspect-[4/5]" items={[
          { title: "Boxy tee 'Noise'", text: "Heavyweight cotton, screen-printed.", price: "₹2,499", photo: p.gallery[0] },
          { title: "Distressed denim set", text: "Jacket and straight jeans.", price: "₹6,999", photo: p.gallery[2] },
          { title: "Six-panel cap", text: "Washed cotton, embroidered.", price: "₹1,499", photo: p.gallery[3] },
          { title: "Heavy hoodie, onyx", text: "320 GSM fleece. Raffle only.", price: "₹4,999", photo: p.gallery[5] },
          { title: "Varsity jacket", text: "Wool body, chenille patch.", price: "₹7,999", photo: p.tall },
          { title: "Ripstop overshirt", text: "Four pockets, relaxed fit.", price: "₹3,999", photo: p.cta },
        ]} /></div>
      </L.Section>
      <L.Section id="how" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>How drops work</L.H2><div className="mt-6"><L.Ticks items={["Turn on alerts for a 10-minute warning", "Your cart holds items for 15 minutes", "One of each piece per person", "Free shipping over ₹3,000; ₹150 below", "Size exchanges or refunds within 7 days"]} /></div></div>
          <div id="sizes"><L.H2>Size guide</L.H2><div className="mt-6"><L.PriceList items={[["S", "Chest 96 cm · length 68 cm", "Slim"], ["M", "Chest 104 cm · length 71 cm", "Relaxed"], ["L", "Chest 112 cm · length 74 cm", "Relaxed"], ["XL", "Chest 120 cm · length 76 cm", "Boxy"]]} note="We cut oversized. Size down for a regular fit." /></div></div>
        </div>
      </L.Section>
      <L.Section id="store" tone="white">
        <L.Split photo={p.about}>
          <L.H2>The Bandra store</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Try every piece in every size, get your jeans hemmed free while you wait, and see past drops hung in the back room. On drop nights there&apos;s a DJ and a queue from about 4 pm.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>The team</L.H2>
        <div className="mt-10 max-w-3xl"><L.Team items={[{ name: "Sana Merchant", role: "Founder · design", photo: p.team[0] }, { name: "Alisha Fernandes", role: "Print studio", photo: p.team[1] }]} /></div>
      </L.Section>
      <L.Section tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do you restock?", "Never. When a drop sells out, it's gone."], ["Is store stock separate?", "Yes, a share of each piece is held for the store, first come first served."], ["Can I return a drop item?", "Within 7 days, unworn with tags, for an exchange or refund."], ["Do you run workshops?", "Screen-print workshops on Saturday mornings, ₹1,800 with two tees included."]]} /></div>
      </L.Section>
      <L.Contact
        title="Get drop alerts"
        sub="We'll message you 10 minutes before each drop."
        fields={[...nameFields, { name: "size", label: "Usual size", type: "select", options: ["S", "M", "L", "XL"], half: true }]}
        submit="Sign me up"
        success="You're on the list."
      />
    </L.Root>
  );
}
