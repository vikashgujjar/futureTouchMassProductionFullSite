import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Brew Theory Coffee — a café and roastery in Koramangala. Realistic one-page site: the brew bar and beans with prices,
   subscriptions, workshops, the room and a workshop form. Young Serif + Work Sans, teal. */

const p = getPhotos("restaurant-05");
const L = realLanding({
  name: "Brew Theory Coffee",
  sub: "Café & roastery · Koramangala",
  links: [{ label: "Menu", href: "#menu" }, { label: "Beans", href: "#beans" }, { label: "Workshops", href: "#workshops" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a workshop",
  head: "font-young-serif",
  body: "font-work-sans",
  colors: { ac: "#2a6f6a", acDark: "#1f5551", ink: "#1e2422", bg: "#ffffff", soft: "#eef4f2", dark: "#1e2422" },
  radius: "12px",
  button: "999px",
  phone: "+91 80 4129 6630",
  whatsapp: true,
  address: "80 Feet Road, Koramangala 4th Block, Bengaluru 560034",
  hours: [["Every day", "7 am – 9 pm"], ["Laptops", "Welcome till 5 pm"], ["Roasting", "Tuesdays"]],
  email: "hello@brewtheory.in",
  legal: "Brew Theory Coffee",
});

export default function Restaurant05() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Koramangala, Bengaluru"
        title="Indian coffee, roasted here every Tuesday."
        text="Pour-overs, espresso and cold brew with single-origin beans from Araku Valley and the Baba Budan hills. Long tables, fast Wi-Fi and fresh bakes every morning."
        photo={p.hero}
        actions={<><L.Btn href="#menu">See the menu</L.Btn><L.Btn href="#beans" kind="light">Buy beans</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="menu" tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2 sub="Every dose weighed, every pour timed.">Brew bar</L.H2><div className="mt-6"><L.PriceList items={[["V60", "Brew time 3:00", "₹260"], ["AeroPress", "Brew time 2:00", "₹240"], ["Chemex for two", "Brew time 4:30", "₹420"], ["Cold brew", "Steeped 18 hours", "₹280"]]} note="Oat milk at no extra charge." /></div></div>
          <div><L.Cards cols={2} aspect="aspect-[3/4]" items={[{ title: "Pour-over", photo: p.tall }, { title: "Latte", photo: p.s.coffee }]} /></div>
        </div>
      </L.Section>
      <L.Section id="beans" tone="soft">
        <L.H2 sub="250 g bags, whole bean or ground for your method.">This month&apos;s beans</L.H2>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <L.PriceList items={[["Araku Valley", "Honey process · red apple, caramel, spice", "from ₹650"], ["Baba Budangiri", "Natural · jaggery, fig, cacao", "from ₹650"], ["Hillside Estate", "Washed · orange, black tea, honey", "from ₹650"]]} />
          <div><h3 className="text-xl font-semibold">Beans by post</h3><p className="mt-3 text-lg leading-relaxed opacity-80">Roasted to order and shipped within 48 hours, every fortnight, from ₹1,100 a month. Pause or skip any time before the next roast date.</p></div>
        </div>
      </L.Section>
      <L.Section id="workshops" tone="white">
        <L.H2 sub="Up to eight people. Paid when you book.">Workshops</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Home espresso 101", text: "Dial in, steam milk, clean up.", price: "₹2,200", meta: "Saturdays, 10 am", photo: p.gallery[1] },
          { title: "Pour-over clinic", text: "V60, Chemex and AeroPress side by side.", price: "₹1,500", meta: "Sundays, 11 am", photo: p.gallery[4] },
          { title: "Cupping", text: "Taste this month's beans like a roaster.", price: "₹900", meta: "First Friday, 6 pm", photo: p.gallery[2] },
        ]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.Split photo={p.about}>
          <L.H2>Stay a while</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Long tables, plugs at every seat and laptops welcome till 5 pm. Bakes come out of our oven every morning, and Friday is latte-art day.</p>
        </L.Split>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do you take bookings?", "Only for workshops and groups of eight or more."], ["When do you roast?", "Every Tuesday."], ["How do I pause my subscription?", "Before the next roast date, by email."], ["Do you ship outside India?", "Not yet."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a workshop"
        sub="Pick a workshop and date and we'll send a payment link."
        fields={[...nameFields, { name: "workshop", label: "Workshop", type: "select", options: ["Home espresso 101", "Pour-over clinic", "Cupping"], half: true }, { name: "date", label: "Date", type: "date", half: true }]}
        submit="Book"
        success="Thanks. We'll send a payment link on WhatsApp."
      />
    </L.Root>
  );
}
