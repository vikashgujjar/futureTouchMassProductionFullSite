import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Aurelia Bridal Atelier — bridal hair and makeup in Jaipur. Realistic one-page site: packages with prices, the
   process, artists, reviews and a date enquiry. Bodoni Moda + Work Sans, ivory and antique gold. */

const p = getPhotos("beauty-salon-04");
const L = realLanding({
  name: "Aurelia",
  sub: "Bridal Atelier · Jaipur",
  links: [{ label: "Packages", href: "#packages" }, { label: "How it works", href: "#process" }, { label: "Artists", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Check your date",
  head: "font-bodoni",
  body: "font-work-sans",
  colors: { ac: "#8f6a2e", acDark: "#735423", ink: "#241c16", bg: "#fdfaf5", soft: "#f4ece0", dark: "#241c16" },
  radius: "2px",
  phone: "+91 98290 12345",
  whatsapp: true,
  address: "C-Scheme, Prithviraj Road, Jaipur 302001",
  hours: [["Monday – Saturday", "11 am – 7 pm, by appointment"], ["Sunday", "Reserved for weddings"]],
  email: "hello@aureliabridal.in",
  legal: "Aurelia Bridal Atelier",
});

const packages = [
  { title: "Engagement & Roka", text: "HD makeup and hair, draping, touch-up kit. One event, up to 5 hours.", price: "₹18,000", photo: p.s.skin },
  { title: "The Wedding Day", text: "Two trials, airbrush makeup, bridal hair, artist on-site for 6 hours.", price: "₹45,000", meta: "Most booked", photo: p.s.bridal },
  { title: "Full Trousseau", text: "Mehendi, sangeet, wedding and reception, plus 4 family looks.", price: "₹1,20,000", photo: p.s.hair },
  { title: "Family & Guests", text: "Mothers, sisters and guests, by a separate artist team.", price: "₹6,500 each", photo: p.gallery[3] },
];

export default function BeautySalon04() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Bridal makeup and hair · Jaipur and destination weddings"
        title="Calm wedding mornings, beautiful photographs."
        text="One lead artist from your first trial to your reception. Most brides book six to nine months ahead."
        photo={p.gallery[1]}
        actions={<><L.Btn href="#contact">Check your date</L.Btn><L.Btn href="#packages" kind="ghost">Packages</L.Btn></>}
      />
      <L.Facts items={[["Wedding Day from ₹45,000", "Two trials included"], ["Destination weddings", "Across India and the Middle East"], ["30% retainer", "Reserves your date"]]} />
      <L.Section id="packages" tone="white">
        <L.H2 sub="Travel within Jaipur is included.">Bridal packages</L.H2>
        <div className="mt-10"><L.Cards cols={4} aspect="aspect-[4/5]" items={packages} /></div>
      </L.Section>
      <L.Section id="process" tone="soft">
        <L.H2>How it works</L.H2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {[["Consultation", "Over chai at the atelier: outfits, venues and the feel you want."], ["Two trials", "Photographed in daylight and flash, so nothing is a surprise."], ["The morning", "Your artist arrives three hours early with a touch-up artist."], ["The reception", "A fresh look for the evening, with long-wear lips."]].map(([t, x], i) => (
            <li key={t} className="rounded-[2px] bg-white p-6"><p className="text-sm font-semibold text-[#8f6a2e]">Step {i + 1}</p><p className="mt-1 text-lg font-semibold">{t}</p><p className="mt-2 opacity-70">{x}</p></li>
          ))}
        </ol>
      </L.Section>
      <L.Section id="team" tone="white">
        <L.Split photo={p.tall}>
          <L.H2>Our artists</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Devika Shekhawat founded Aurelia so every bride has the same artist from consultation to reception. A second team styles family and guests.</p>
          <div className="mt-8"><L.Team items={[{ name: "Devika Shekhawat", role: "Founder & lead artist" }, { name: "Ananya Mathur", role: "Senior artist, hair" }, { name: "Ruhi Bhatia", role: "Senior artist, skin" }]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From our brides</L.H2>
        <div className="mt-10"><L.Reviews items={[["Devika read my face better than I did. Eleven hours, three ceremonies, and not one touch-up I had to ask for.", "Nandini R., Jaipur"], ["They planned all four looks as a set. Every photograph from the week feels like one story.", "Kavya S., Jodhpur"], ["Our mothers were ready first and calm, which made the whole morning calm.", "Aisha M., Goa"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How early should I book?", "Most brides book 6–9 months ahead. November to February fills first."], ["How do I reserve my date?", "With a 30% retainer once you've seen your quote. The balance is due a week before the first function."], ["Do you travel?", "Yes, across India and to the Middle East. Travel and stay are billed at cost."], ["When will my artist arrive?", "Three hours before your first photograph."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Check your date"
        sub="Tell us your date and functions. We'll reply within one working day with availability and a quote."
        fields={[...nameFields, { name: "package", label: "Package", type: "select", options: [...packages.map((x) => x.title), "Not sure yet"], half: true }, { name: "date", label: "Wedding date", type: "date", required: true, half: true }, { name: "notes", label: "City, venue and functions (optional)", type: "textarea", rows: 3 }]}
        submit="Send enquiry"
        success="We'll check your date and reply with a quote within one working day."
      />
    </L.Root>
  );
}
