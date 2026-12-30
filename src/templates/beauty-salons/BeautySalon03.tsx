import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Studio Kesh — a cutting and colour studio in Bandra West. Realistic one-page site with a fixed price list.
   Figtree, off-white, black and mustard. */

const p = getPhotos("beauty-salon-03");
const L = realLanding({
  name: "Studio Kesh",
  sub: "Hair studio · Bandra West",
  links: [{ label: "Prices", href: "#prices" }, { label: "Studio", href: "#about" }, { label: "Stylists", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Book",
  head: "font-figtree font-extrabold tracking-[-0.02em]",
  body: "font-figtree",
  colors: { ac: "#d9a520", acDark: "#bf8f14", ink: "#141414", bg: "#f7f6f2", soft: "#ecebe5", dark: "#141414", onAc: "#141414" },
  radius: "4px",
  phone: "+91 22 2642 1414",
  whatsapp: true,
  address: "14 Chapel Road, Bandra West, Mumbai 400050",
  hours: [["Tuesday – Sunday", "10 am – 9 pm"], ["Monday", "Closed"]],
  email: "desk@studiokesh.in",
  legal: "Kesh Hair Studio Private Limited",
  header: "dark",
});

const prices: [string, string, string, string][] = [
  ["Cut", "Precision cut", "45 min", "₹1,600"], ["Cut", "Restyle & reshape", "75 min", "₹2,400"],
  ["Colour", "Global colour", "120 min", "₹5,200"], ["Colour", "Balayage", "180 min", "₹8,900"],
  ["Care", "Keratin smoothing", "150 min", "₹7,500"], ["Care", "Scalp facial", "40 min", "₹1,800"],
];

export default function BeautySalon03() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Hair studio in Bandra West, Mumbai"
        title="Senior stylists. Fixed prices."
        text="Cuts, colour and keratin by stylists with eight years or more behind the chair. No surcharge for long hair."
        photo={p.about}
        actions={<><L.Btn href="#contact">Book a chair</L.Btn><L.Btn href="#prices" kind="ghost">Price list</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="prices" tone="white">
        <L.H2 sub="Prices include GST. Balayage and keratin are held with a 20% deposit.">Price list</L.H2>
        <div className="mt-10 grid gap-12 md:grid-cols-3">
          {["Cut", "Colour", "Care"].map((g) => <L.PriceList key={g} title={g} items={prices.filter((x) => x[0] === g).map(([, n, t, pr]) => [n, t, pr])} />)}
        </div>
        <div className="mt-12"><L.Cards items={[{ title: "Cuts", text: "Precision cuts and full restyles, wet or dry by texture.", photo: p.s.hair }, { title: "Colour", text: "Global colour and hand-painted balayage, matched in daylight.", photo: p.s.color }, { title: "Care", text: "Formaldehyde-free keratin and scalp facials.", photo: p.s.skin }]} /></div>
      </L.Section>
      <L.Section id="about" tone="soft">
        <L.Split photo={p.gallery[3]} flip>
          <L.H2>The studio on Chapel Road</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Opened in 2016 in a former printing press. Eight chairs, seven senior stylists, one guest per chair, and music low enough to talk over.</p>
          <div className="mt-6"><L.Ticks items={["Consultation before every cut", "No juniors practising on guests", "Free 14-day tweak after a restyle", "A two-minute routine to take home"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section id="team" tone="white">
        <L.H2>Our stylists</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Rhea Kapoor", role: "Founder, cutting · 14 yrs", photo: p.team[0] }, { name: "Zoya Irani", role: "Colour director · 11 yrs", photo: p.team[1] }, { name: "Sana Qureshi", role: "Curly & textured hair · 8 yrs", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="dark">
        <L.H2 light center>Reviews</L.H2>
        <div className="mt-10"><L.Reviews light items={[["Twenty minutes of questions before a single cut. Best haircut I've had in Mumbai.", "Aditi R."], ["Fixed price, no surprises, no upselling. They taught me a two-minute routine.", "Kunal M."], ["Sana understood my curls in a way nobody else has.", "Zara S."]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do you take walk-ins?", "Only when a stylist is free, which is rare on weekends."], ["Why don't you charge more for long hair?", "The price is for the service, not the length."], ["What's the cancellation policy?", "Free up to 24 hours before. Inside 24 hours we charge 50%."], ["Is the studio accessible?", "We're on the first floor with no lift. Call ahead and we'll arrange a ground-floor chair."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Book a chair"
        sub="We confirm every booking within 30 minutes during studio hours."
        note="First floor, no lift."
        fields={[...nameFields, { name: "service", label: "Service", type: "select", options: prices.map((x) => x[1]), half: true }, { name: "date", label: "Preferred date", type: "date", required: true, half: true }, { name: "notes", label: "Anything we should know? (optional)", type: "textarea", rows: 3 }]}
        submit="Request booking"
        success="We'll call or WhatsApp you within 30 minutes to confirm."
      />
    </L.Root>
  );
}
