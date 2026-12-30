import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Linen Loom — a handloom linen and khadi label with a studio in Assagao and a store in Indiranagar. Realistic
   one-page site: pieces with prices, free mending and take-back, where to visit and a contact form. Lora + Instrument Sans, olive. */

const p = getPhotos("boutique-05");
const L = realLanding({
  name: "Linen Loom",
  sub: "Handloom linen · Goa & Bengaluru",
  links: [{ label: "Shop", href: "#shop" }, { label: "Mending", href: "#mending" }, { label: "Visit", href: "#visit" }, { label: "FAQ", href: "#faq" }],
  cta: "Visit the store",
  head: "font-lora font-semibold",
  body: "font-instrument-sans",
  colors: { ac: "#556b2f", acDark: "#435524", ink: "#24261f", bg: "#fdfcf8", soft: "#f1f0e6", dark: "#24261f" },
  radius: "10px",
  button: "10px",
  phone: "+91 832 226 8140",
  whatsapp: true,
  address: "12th Main, Indiranagar, Bengaluru 560038",
  hours: [["Bengaluru store", "Tue – Sun, 11 am – 8 pm"], ["Assagao studio", "Saturdays, 10 am – 4 pm"], ["Mending desk", "Replies in 2 working days"]],
  email: "hello@linenloom.in",
  legal: "Linen Loom",
});

export default function Boutique05() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Handwoven linen & khadi · made in Goa"
        title="Linen clothes, woven by hand and mended free."
        text="Shirts, dresses and trousers in handloom linen and khadi, naturally dyed and finished in our Assagao workshop, in runs of 40. Free mending for as long as you own them."
        photo={p.hero}
        actions={<><L.Btn href="#shop">See the collection</L.Btn><L.Btn href="#visit" kind="light">Visit us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="shop" tone="white">
        <L.H2 sub="Prices include GST. True to size with a relaxed fit.">The monsoon edit</L.H2>
        <div className="mt-10"><L.Cards cols={4} aspect="aspect-[4/5]" items={[
          { title: "Ponduru khadi shirt", text: "Indigo, natural dye", price: "₹4,200", photo: p.gallery[0] },
          { title: "Phulia linen dress", text: "Oat, undyed", price: "₹6,800", photo: p.s.dresses },
          { title: "Wide-leg trousers", text: "Olive, harda dye", price: "₹4,900", photo: p.gallery[1] },
          { title: "Market tote", text: "Handwoven jute", price: "₹1,800", photo: p.gallery[5] },
        ]} /></div>
      </L.Section>
      <L.Section id="mending" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Free mending, for life</L.H2><p className="mt-5 text-lg leading-relaxed opacity-80">Loose seam, worn elbow or missing button? Post it with our prepaid label or drop it at the store, and we&apos;ll repair it by hand within 14 days, free.</p></div>
          <div><L.H2>Take-back credit</L.H2><p className="mt-5 text-lg leading-relaxed opacity-80">Done with a piece? Send it back and we add 20% of its price as credit, valid for two years. We mend it and find it a new home.</p></div>
        </div>
      </L.Section>
      <L.Section tone="white">
        <L.Split photo={p.gallery[2]}>
          <L.H2>From the loom</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">We buy cloth directly from weaving families in Phulia, Ponduru and Bhagalpur, dye it with indigo, harda and madder, and cut and finish every piece in Assagao. No synthetic fibres, and plastic-free packaging.</p>
        </L.Split>
      </L.Section>
      <L.Section id="visit" tone="soft">
        <L.H2>Where to find us</L.H2>
        <div className="mt-8"><L.PriceList items={[["Bengaluru store", "12th Main, Indiranagar", "Tue – Sun, 11 am – 8 pm"], ["Assagao studio", "North Goa, see the workshop", "Saturdays, 10 am – 4 pm"], ["Online", "Delivery across India", "3–6 working days"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How do I wash handloom linen?", "Cold, gentle, in shade, with a mild soap. It softens with every wash."], ["Do you restock styles?", "Each style is made in a run of 40. Some come back later in a new dye."], ["Can I return something?", "Yes, unworn with the tag on, within 7 days of delivery."], ["Will natural dyes fade?", "They soften gently over time. Wash cold and dry in shade."]]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From customers</L.H2>
        <div className="mt-10"><L.Reviews items={[["My khadi shirt came back from mending with a tiny sashiko patch. I love it even more now.", "Rahul, Bengaluru"], ["The softest linen I own, and it gets better every wash.", "Meera, Goa"], ["Visiting the Assagao studio on a Saturday was the best part of our trip.", "Tara, Pune"]]} /></div>
      </L.Section>
      <L.Contact
        title="Get in touch"
        sub="Questions about sizing, a mend or a studio visit."
        fields={[...nameFields, { name: "topic", label: "About", type: "select", options: ["Sizing", "An order", "Mending", "Take-back", "Studio visit"], half: true }]}
        submit="Send message"
        success="Thank you. We'll reply within two working days."
      />
    </L.Root>
  );
}
