import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Vivaah Bridal House — a bridal couture house in Banjara Hills, Hyderabad. Realistic one-page site: services with
   starting prices, a bridal timeline, the stylists and an appointment form. Prata + Nunito, ivory and antique gold. */

const p = getPhotos("boutique-04");
const L = realLanding({
  name: "Vivaah Bridal House",
  sub: "Bridal couture · Hyderabad",
  links: [{ label: "Services", href: "#services" }, { label: "Timeline", href: "#timeline" }, { label: "Stylists", href: "#stylists" }, { label: "FAQ", href: "#faq" }],
  cta: "Book an appointment",
  head: "font-prata",
  body: "font-nunito",
  colors: { ac: "#8a6a2f", acDark: "#6e5424", ink: "#2b2118", bg: "#fffdf8", soft: "#f7f0e2", dark: "#2b2118" },
  radius: "12px",
  button: "999px",
  phone: "040 6655 4433",
  whatsapp: true,
  address: "Road No. 10, Banjara Hills, Hyderabad 500034",
  hours: [["Mon – Sat", "11 am – 8 pm"], ["Sunday", "By appointment"], ["Bridal suite", "Appointments only"]],
  email: "brides@vivaahbridal.in",
  legal: "Vivaah Bridal House",
});

export default function Boutique04() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Bridal couture · Banjara Hills"
        title="Bridal lehengas, designed from your story."
        text="Hand-embroidered lehengas, reception gowns and bridal jewellery, with three fittings and a draping artist on your wedding morning. Your first consultation is free."
        photos={[p.s.ethnic, p.gallery[1], p.s.jewelry]}
        actions={<><L.Btn href="#contact">Book an appointment</L.Btn><L.Btn href={L.wa} kind="outline">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="Starting prices. All fittings and alterations until the wedding are included.">Services</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Bridal lehengas", text: "Zardozi, dabka and resham, by hand.", price: "from ₹2.8 L", photo: p.gallery[0] },
          { title: "Reception gowns", text: "Gowns and saree-gowns for the evening.", price: "from ₹1.6 L", photo: p.tall },
          { title: "Bridal jewellery", text: "Sets chosen to match your outfits.", price: "from ₹85,000", photo: p.s.jewelry },
        ]} /></div>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["Trousseau styling", "Every function, one plan", "Quoted"], ["Groom & family", "Sherwanis and family outfits", "from ₹65,000"]]} /></div>
      </L.Section>
      <L.Section id="timeline" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Your bridal timeline</L.H2><div className="mt-6"><L.PriceList items={[["6 months before", "First consultation and colour story", ""], ["5 months", "Fabric approval and embroidery samples", ""], ["3 months", "First fitting on a toile", ""], ["6 weeks", "Second fitting with embroidery", ""], ["2 weeks", "Final fitting and draping", ""]]} /></div></div>
          <div><L.H2>Always included</L.H2><div className="mt-6"><L.Ticks items={["Two-hour first consultation, free", "Private suite for up to six, with chai and mithai", "Three fittings and all alterations", "Delivery in wedding week, packed in muslin", "A draping artist on the wedding morning"]} /></div></div>
        </div>
      </L.Section>
      <L.Section id="stylists" tone="white">
        <L.H2>Our stylists</L.H2>
        <div className="mt-10 max-w-3xl"><L.Team items={[{ name: "Meenakshi Rao", role: "Founder & head designer", photo: p.team[0] }, { name: "Aditi Varma", role: "Bridal stylist", photo: p.team[1] }]} round /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From our brides</L.H2>
        <div className="mt-10"><L.Reviews items={[["They listened to every little thing — my nani's colours, my mother's jewellery — and made it one lehenga.", "Sanjana, married February 2026"], ["The draping artist on the morning was a lifesaver.", "Harini, Hyderabad"], ["My whole family came to the suite and nobody felt rushed.", "Divya, Bengaluru"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How early should I start?", "Six to eight months before the wedding for fully custom couture."], ["Can my family come?", "Of course. The private suite seats up to six."], ["How do payments work?", "A 50% advance once your design is approved, and the balance before the final fitting."], ["Are alterations included?", "All three fittings and any alterations until the wedding day."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a bridal appointment"
        sub="Tell us your wedding date and our bridal team will call you."
        fields={[...nameFields, { name: "date", label: "Wedding date", type: "date", half: true }, { name: "service", label: "Looking for", type: "select", options: ["Bridal lehenga", "Reception gown", "Bridal jewellery", "Trousseau styling", "Groom & family"], half: true }]}
        submit="Request an appointment"
        success="Thank you. Our bridal team will call you."
      />
    </L.Root>
  );
}
