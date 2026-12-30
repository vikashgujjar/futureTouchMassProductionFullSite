import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Patisserie Lune — a French patisserie in Koregaon Park, Pune. Realistic one-page site: cakes with sizes and prices,
   the counter, afternoon tea, classes and a cake order form. Italiana + Figtree, pistachio green. */

const p = getPhotos("restaurant-10");
const L = realLanding({
  name: "Patisserie Lune",
  sub: "French patisserie · Koregaon Park",
  links: [{ label: "Cakes", href: "#cakes" }, { label: "Counter", href: "#counter" }, { label: "Classes", href: "#classes" }, { label: "FAQ", href: "#faq" }],
  cta: "Order a cake",
  head: "font-italiana",
  body: "font-figtree",
  colors: { ac: "#5d7a37", acDark: "#48602a", ink: "#23241f", bg: "#ffffff", soft: "#f3f5ec", dark: "#23241f" },
  radius: "16px",
  button: "999px",
  phone: "+91 20 2615 7788",
  whatsapp: true,
  address: "Lane 5, Koregaon Park, Pune 411001",
  hours: [["Tue – Sun", "8 am – 8 pm"], ["Croissants out", "8 am"], ["Afternoon tea", "Weekends, 3 – 6 pm"]],
  email: "bonjour@patisserielune.in",
  legal: "Patisserie Lune",
});

export default function Restaurant10() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Lane 5, Koregaon Park"
        title="Croissants at 8, cakes for every celebration."
        text="French pastries baked every morning, macarons, gâteaux and five celebration cakes, each with an eggless version at no extra cost."
        photos={[p.hero, p.gallery[0], p.gallery[2]]}
        actions={<><L.Btn href="#contact">Order a cake</L.Btn><L.Btn href="#cakes" kind="outline">See the cakes</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="cakes" tone="white">
        <L.H2 sub="48 hours' notice. Eggless versions at no extra cost.">Celebration cakes</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["Lune Signature", "Pistachio sponge, rose crémeux, raspberry · 1 kg", "₹2,400"], ["Chocolat Noir", "70% dark chocolate, hazelnut praline · 1 kg", "₹2,200"], ["Fraisier", "Fresh strawberries, vanilla mousseline · 1 kg", "₹2,600"], ["Mangue Passion", "Alphonso mango, passionfruit, coconut · 6\"", "₹1,650"], ["Earl Grey Pear", "Bergamot mousse, poached pear · 6\"", "₹1,750"]]} note="Custom and tiered cakes need two weeks, with a tasting included." /></div>
      </L.Section>
      <L.Section id="counter" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>At the counter</L.H2><div className="mt-6"><L.PriceList items={[["Macarons", undefined, "₹90 each"], ["Cinnamon rolls", undefined, "₹220"], ["Breads & viennoiserie", undefined, "from ₹160"], ["Gâteau slices", undefined, "₹340"]]} /></div></div>
          <div><L.H2>Boxes & gifts</L.H2><div className="mt-6"><L.PriceList items={[["Macaron box (12)", undefined, "₹1,080"], ["Viennoiserie box (6)", undefined, "₹720"], ["Wedding favours", "With a name tag", "from ₹180 a box"]]} note="Chilled delivery across Pune, ₹250." /></div></div>
        </div>
      </L.Section>
      <L.Section tone="white">
        <L.Split photo={p.gallery[5]}>
          <L.H2>Weekend afternoon tea</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Six pastries, two scones, sandwiches and a pot of tea each, for two, ₹1,950. Saturdays and Sundays, 3 to 6 pm.</p>
        </L.Split>
      </L.Section>
      <L.Section id="classes" tone="soft">
        <L.H2 sub="Up to eight people. Paid when you book.">Baking classes</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Macarons", text: "Saturdays, 11 am · 3 hours", price: "₹3,800", photo: p.gallery[3] },
          { title: "Croissants by hand", text: "Sundays, 9 am · 4 hours", price: "₹4,500", photo: p.hero },
          { title: "Kids' cupcakes", text: "Saturdays, 3 pm · 2 hours", price: "₹1,800", photo: p.gallery[1] },
        ]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How early should I order?", "48 hours for menu cakes, two weeks for custom cakes."], ["Can I cancel a cake order?", "Up to 24 hours before collection for menu cakes. Custom cakes can't be cancelled once started."], ["Do you deliver?", "Yes, in a chilled van across Pune for ₹250."], ["Can you make nut-free cakes?", "Tell us when you order. We can't guarantee there are no traces."]]} /></div>
      </L.Section>
      <L.Contact
        title="Order a cake"
        sub="Choose your cake and date, and we'll confirm on WhatsApp."
        fields={[...nameFields, { name: "cake", label: "Cake", type: "select", options: ["Lune Signature", "Chocolat Noir", "Fraisier", "Mangue Passion", "Earl Grey Pear", "Custom cake"], half: true }, { name: "date", label: "Collection date", type: "date", half: true }]}
        submit="Send order"
        success="Merci. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
