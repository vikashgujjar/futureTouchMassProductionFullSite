import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Monochrome Men — a made-to-measure menswear tailor on Mereweather Road, Colaba. Realistic one-page site: prices,
   the four steps, the tailors, visits to offices and homes, and a fitting form. Gloock + Montserrat, navy on white. */

const p = getPhotos("boutique-06");
const L = realLanding({
  name: "Monochrome Men",
  sub: "Tailoring · Colaba, Mumbai",
  links: [{ label: "Prices", href: "#prices" }, { label: "Process", href: "#process" }, { label: "Tailors", href: "#tailors" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a fitting",
  head: "font-gloock",
  body: "font-montserrat",
  colors: { ac: "#22365a", acDark: "#182844", ink: "#16181d", bg: "#ffffff", soft: "#f0f2f5", dark: "#16181d" },
  radius: "4px",
  button: "4px",
  phone: "+91 22 2287 5500",
  whatsapp: true,
  address: "4 Mereweather Road, Colaba, Mumbai 400001",
  hours: [["Mon – Sat", "11 am – 8 pm"], ["Sunday", "Fittings by appointment"], ["Office & home visits", "Across Mumbai"]],
  email: "fittings@monochromemen.in",
  legal: "Monochrome Men",
  header: "dark",
});

export default function Boutique06() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Made-to-measure tailoring · Colaba"
        title="A suit that fits the way you stand."
        text="Suits, bandhgalas and shirts cut from your own paper pattern, with two fittings at our store, your office or your home. From ₹48,000 for a suit, ready in three to four weeks."
        photos={[p.tall]}
        actions={<><L.Btn href="#contact">Book a fitting</L.Btn><L.Btn href={L.wa} kind="outline">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="prices" tone="white">
        <L.H2 sub="The final price depends mostly on the cloth. You get a written quote before we cut.">Prices</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Two-piece suit", text: "Single or double-breasted, half-canvas.", price: "from ₹48,000", meta: "3–4 weeks", photo: p.s.menswear },
          { title: "Bandhgala", text: "For weddings and formal evenings.", price: "from ₹38,000", meta: "3–4 weeks", photo: p.gallery[4] },
          { title: "Shirts", text: "Cotton and linen, with your monogram.", price: "from ₹6,500", meta: "2 weeks", photo: p.gallery[1] },
        ]} /></div>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["Wedding wardrobe", "5–8 weeks", "Quoted per wardrobe"], ["Alterations", "On our pieces and others", "from ₹800"]]} note="50% advance once the cloth is chosen, balance at the final fitting." /></div>
      </L.Section>
      <L.Section id="process" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>How it works</L.H2><div className="mt-6"><L.Ticks items={["Measure: 28 measurements and posture notes", "Choose: cloth, lining, lapel and buttons from 400+ swatches", "Cut & baste: your own paper pattern, cut by hand", "Final fit: second fitting, pressing and delivery"]} /></div></div>
          <div><L.H2>We come to you</L.H2><p className="mt-5 text-lg leading-relaxed opacity-80">Short on time? We measure and fit at offices and homes across Mumbai. Your pattern stays on file, so your next suit usually needs just one fitting.</p></div>
        </div>
      </L.Section>
      <L.Section id="tailors" tone="white">
        <L.H2>The tailors</L.H2>
        <div className="mt-10 max-w-3xl"><L.Team items={[{ name: "Kaizad Daruwala", role: "Second-generation tailor", photo: p.team[0] }, { name: "Imran Shaikh", role: "Head cutter", photo: p.team[1] }]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From clients</L.H2>
        <div className="mt-10"><L.Reviews items={[["Three suits in, and they still remember I stand with one shoulder lower.", "Karthik, Bengaluru"], ["My wedding bandhgala was finished in five weeks and fit perfectly.", "Nikhil, Mumbai"], ["They came to my office for both fittings. Couldn't be easier.", "Farhan, Mumbai"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How many fittings?", "Two for a first suit. Once your pattern is on file, usually one."], ["How long does a suit take?", "Three to four weeks from choosing the cloth."], ["Can I cancel?", "Yes, with a full refund, until the cloth is cut."], ["Are alterations included?", "One free alteration within 30 days of delivery."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a fitting"
        sub="About an hour for measurements, cloth and style. No charge until you order."
        fields={[...nameFields, { name: "where", label: "Where", type: "select", options: ["At the store", "At my office", "At home"], half: true }, { name: "date", label: "Preferred date", type: "date", half: true }]}
        submit="Request a fitting"
        success="Thank you. We'll call to confirm."
      />
    </L.Root>
  );
}
