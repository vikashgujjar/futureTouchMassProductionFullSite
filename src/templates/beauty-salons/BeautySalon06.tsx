import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* The Barber Guild — a family barbershop in Banjara Hills since 1987. Realistic one-page site: price board, barbers,
   reviews and booking. Montserrat, navy and barber red. */

const p = getPhotos("beauty-salon-06");
const L = realLanding({
  name: "The Barber Guild",
  sub: "Since 1987 · Banjara Hills",
  links: [{ label: "Prices", href: "#prices" }, { label: "Our story", href: "#about" }, { label: "Barbers", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a chair",
  head: "font-montserrat font-extrabold uppercase tracking-[0.01em]",
  body: "font-montserrat",
  colors: { ac: "#c62f2f", acDark: "#a52525", ink: "#16202e", bg: "#f6f5f2", soft: "#e9ecf1", dark: "#16202e" },
  radius: "4px",
  phone: "+91 40 2345 6789",
  address: "Road No. 12, Banjara Hills, Hyderabad 500034",
  hours: [["Monday – Saturday", "9 am – 9 pm"], ["Sunday", "10 am – 4 pm"]],
  email: "chair@thebarberguild.in",
  legal: "The Barber Guild",
  header: "dark",
});

const prices: [string, string][] = [["Classic scissor cut", "₹450"], ["Skin fade", "₹550"], ["Hot towel shave", "₹400"], ["Beard sculpt & line-up", "₹350"], ["The Guild (cut + shave + facial)", "₹1,250"], ["Father & son", "₹750"], ["Grey blending", "₹900"], ["Head & shoulder massage", "₹500"]];

export default function BeautySalon06() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Barbershop · Road No. 12, Banjara Hills"
        title="Cuts and shaves, the proper way."
        text="Three generations of the Khan family, three chairs, and a fresh blade opened in front of you for every shave. Walk-ins always welcome."
        photo={p.cta}
        actions={<><L.Btn href="#contact">Book a chair</L.Btn><L.Btn href="#prices" kind="ghost">Price board</L.Btn></>}
      />
      <L.Facts items={[["Walk-ins welcome", "Weekday waits under 15 minutes"], ["Cuts from ₹450", "Cash, card or UPI"], ["Kids cut free on Sundays", "Under 10, with a parent's shave"]]} />
      <L.Section id="prices" tone="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <div><L.H2 sub="Prices include GST.">Price board</L.H2><div className="mt-8"><L.PriceList items={prices.map(([n, pr]) => [n, undefined, pr])} /></div></div>
          <L.Cards cols={2} items={[{ title: "Skin fade", text: "Bare skin to length, razor line-up.", photo: p.gallery[0] }, { title: "Hot towel shave", text: "Two towels, hand-whipped lather, 45 minutes.", photo: p.s.spa }, { title: "Beard sculpt", text: "Shaped to your jaw, razor lines.", photo: p.gallery[4] }, { title: "Classic cut", text: "Scissor-over-comb taper and neck shave.", photo: p.s.hair }]} />
        </div>
      </L.Section>
      <L.Section id="about" tone="soft">
        <L.Split photo={p.gallery[3]}>
          <L.H2>Three generations</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Rafiq Khan opened his first shop in Abids in 1987 with two chairs. The shop moved to Banjara Hills in 1999. His son Imran added the hot towel shave in 2011, and his grandson Zaid brought skin fades in 2024.</p>
        </L.Split>
      </L.Section>
      <L.Section id="team" tone="white">
        <L.H2>Our barbers</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Ustad Rafiq Khan", role: "Chair 1 · since 1987", photo: p.team[0] }, { name: "Imran Khan", role: "Chair 2 · beards & shaves", photo: p.team[1] }, { name: "Zaid Khan", role: "Chair 3 · fades", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="dark">
        <L.H2 light center>What customers say</L.H2>
        <div className="mt-10"><L.Reviews light items={[["My father brought me here in 1996. I bring my son now.", "Syed A."], ["Best hot towel shave in Hyderabad. A fresh blade every time.", "Karthik R."], ["Zaid's fade lasted a clean three weeks. Booked online, no waiting.", "Rohan V."]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need to book?", "No, walk-ins are always welcome. On weekends, booking skips the wait."], ["What if I'm late?", "We hold a booked chair for 10 minutes."], ["Do you cut children's hair?", "Yes, from age three."], ["Do you sell gift vouchers?", "Yes, for any service, valid for 12 months."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Book a chair"
        sub="Pick a time and we'll hold the chair for 10 minutes."
        fields={[...nameFields, { name: "service", label: "Service", type: "select", options: prices.map(([n]) => n), half: true }, { name: "date", label: "Date", type: "date", required: true, half: true }]}
        submit="Book chair"
        success="Your chair is requested. We'll call to confirm."
      />
    </L.Root>
  );
}
