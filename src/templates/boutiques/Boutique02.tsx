import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Saanjh — a family sari, lehenga and jewellery shop in Johari Bazaar, Jaipur, since 1971. Realistic one-page site:
   what's in the shop with marked prices, the tailoring room, the family and a viewing form. Cinzel + Lora, marigold. */

const p = getPhotos("boutique-02");
const L = realLanding({
  name: "Saanjh",
  sub: "Johari Bazaar, Jaipur · since 1971",
  links: [{ label: "Shop", href: "#shop" }, { label: "Prices", href: "#prices" }, { label: "Our story", href: "#story" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a viewing",
  head: "font-cinzel font-semibold",
  body: "font-lora",
  colors: { ac: "#b45309", acDark: "#92400e", ink: "#2b1d14", bg: "#fffbf3", soft: "#fbefdc", dark: "#2b1d14" },
  radius: "6px",
  button: "6px",
  phone: "0141 257 7171",
  whatsapp: true,
  address: "Shop No. 214, Johari Bazaar, Jaipur 302003",
  hours: [["Wed – Mon", "11 am – 9 pm"], ["Tuesday", "Closed"], ["Private viewings", "By appointment"]],
  email: "padhariye@saanjh.in",
  legal: "Saanjh",
});

export default function Boutique02() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Johari Bazaar, Jaipur · since 1971"
        title="Sarees, lehengas and jewellery, at marked prices."
        text="Banarasi, Kanjeevaram, bandhej and chanderi bought directly from weaver families, bridal lehengas and kundan jewellery. Blouses stitched in seven days. Chai is on us."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Book a private viewing</L.Btn><L.Btn href={L.wa} kind="light">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="shop" tone="white">
        <L.H2 sub="Walk in any open day. Every price is on the tag, GST included.">In the shop</L.H2>
        <div className="mt-10"><L.Cards cols={4} aspect="aspect-[3/4]" items={[
          { title: "Sarees", text: "Banarasi, Kanjeevaram, chanderi, bandhej.", price: "From ₹14,500", photo: p.tall },
          { title: "Lehengas", text: "Gota-patti, zardozi and mirror-work.", price: "From ₹58,000", photo: p.gallery[4] },
          { title: "Jewellery", text: "Kundan haathphools, chandbalis, tikkas.", price: "From ₹6,400", photo: p.s.jewelry },
          { title: "Family styling", text: "One colour story for the whole family.", price: "Viewing free", photo: p.gallery[1] },
        ]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Examples and prices</L.H2><div className="mt-6"><L.PriceList items={[["Banarasi Kadhua saree", "Varanasi · silk, zari", "₹42,000"], ["Kanjeevaram silk saree", "Kanchipuram", "₹68,000"], ["Bandhej georgette saree", "Jaipur", "₹14,500"], ["Gota-patti lehenga", "Jaipur", "₹1,24,000"], ["Kundan haathphool", "Gold-plated silver", "₹22,500"]]} note="Prices include GST. No bargaining needed." /></div></div>
          <div><L.H2>Tailoring room</L.H2><div className="mt-6"><L.PriceList items={[["Blouse stitching", "About 7 days", "from ₹2,200"], ["Rush stitching", "3 days", "Ask us"], ["Fall and pico", "Same day", "Free"], ["Heirloom border & zari repair", "By hand", "from ₹4,500"]]} /></div></div>
        </div>
      </L.Section>
      <L.Section id="story" tone="white">
        <L.Split photo={p.team[1]} flip>
          <L.H2>Three generations in Johari Bazaar</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Saanjh started as a single counter in 1971. Rekha Mathur, the third generation, still buys directly from weaver families and keeps the old rules: fixed prices, no rush, and chai for everyone.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From our customers</L.H2>
        <div className="mt-10"><L.Reviews items={[["My mother's wedding saree was restored here and matched with a new blouse. I wore it at my own sangeet.", "Priya, Lucknow"], ["They styled our whole family for my brother's wedding, eleven of us, and every colour worked.", "Aditya, Kanpur"], ["Honest prices and endless patience. We spent three hours and never felt rushed.", "Neha, Jaipur"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Are prices fixed?", "Yes, prices are marked and include GST. No bargaining needed."], ["Do you stitch blouses?", "Yes, in about 7 days, from ₹2,200. Rush stitching in 3 days is available."], ["Can you restore an old saree?", "Yes. Bring it in for a free assessment and quote."], ["Do I need an appointment?", "No, walk in any open day. Book the upstairs room for bridal or family styling."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a private viewing"
        sub="Tell us the occasion and colours, and we'll have pieces ready upstairs."
        fields={[...nameFields, { name: "service", label: "Looking for", type: "select", options: ["Sarees", "Lehengas", "Jewellery", "Family wedding styling", "Heirloom restoration"], half: true }, { name: "date", label: "Preferred day", type: "date", half: true }]}
        submit="Request a viewing"
        success="Thank you. We'll call to confirm."
      />
    </L.Root>
  );
}
