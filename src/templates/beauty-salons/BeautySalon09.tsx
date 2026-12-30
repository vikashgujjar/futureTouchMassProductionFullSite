import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Ojas Ayurvedic Spa — Ayurvedic therapies and retreats in Fort Kochi. Realistic one-page site: therapies, retreats,
   the vaidya, reviews and booking. Marcellus + Work Sans, deep green and warm gold. */

const p = getPhotos("beauty-salon-09");
const L = realLanding({
  name: "Ojas",
  sub: "Ayurvedic spa · Fort Kochi",
  links: [{ label: "Therapies", href: "#therapies" }, { label: "Retreats", href: "#retreats" }, { label: "Our vaidya", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Book",
  head: "font-marcellus",
  body: "font-work-sans",
  colors: { ac: "#24513a", acDark: "#1a3d2b", ink: "#1f241e", bg: "#fbf8f0", soft: "#eef0e4", dark: "#1a2a20" },
  radius: "6px",
  phone: "+91 484 221 5566",
  address: "Ojas Tharavad, Princess Street, Fort Kochi, Kerala 682001",
  hours: [["Every day", "7 am – 8 pm"]],
  email: "care@ojasayurveda.in",
  legal: "Ojas Wellness Private Limited",
});

export default function BeautySalon09() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Ayurvedic spa in Fort Kochi, Kerala"
        title="Classical Ayurveda in an old Kochi house."
        text="Abhyanga, shirodhara and residential Panchakarma, planned by our resident vaidya after a pulse consultation."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Book a consultation</L.Btn><L.Btn href="#therapies" kind="ghost">Therapies</L.Btn></>}
      />
      <L.Facts items={[["Open every day", "7 am – 8 pm"], ["Consultation ₹800", "Adjusted against your first therapy"], ["Same-gender therapists", "As is traditional in Kerala"]]} />
      <L.Section id="therapies" tone="white">
        <L.H2 sub="Prices include GST.">Therapies</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Abhyanga", text: "Four-hand massage with warm herbal oils.", price: "₹3,800", meta: "60 min", photo: p.s.spa }, { title: "Shirodhara", text: "A stream of warm oil over the forehead.", price: "₹4,500", meta: "45 min", photo: p.s.skin }, { title: "Udvartana", text: "Herbal powder massage that tones the skin.", price: "₹3,200", meta: "50 min", photo: p.tall }, { title: "Mukha Lepam", text: "Kumkumadi face ritual with sandalwood.", price: "₹2,600", meta: "40 min", photo: p.s.color }]} /></div>
      </L.Section>
      <L.Section id="retreats" tone="soft">
        <L.H2 sub="Room, sattvic meals, daily therapies, medicines and yoga included.">Residential retreats</L.H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[["3 nights", "Rejuvenation", "₹38,000"], ["7 nights", "Panchakarma Lite", "₹96,000"], ["14 nights", "Complete Panchakarma", "₹1,85,000"]].map(([d, n, pr]) => <div key={n} className="rounded-[6px] bg-white p-6"><p className="text-sm font-semibold text-[#24513a]">{d}</p><p className="font-marcellus mt-1 text-2xl">{n}</p><p className="mt-3 text-2xl font-bold">{pr}</p></div>)}
        </div>
        <p className="mt-6 text-sm opacity-65">Retreats are confirmed with a 30% deposit, refundable in full up to 21 days before arrival.</p>
      </L.Section>
      <L.Section id="team" tone="white">
        <L.Split photo={p.about}>
          <L.H2>Our vaidya and therapists</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Dr. Lakshmi Menon (BAMS, MD Ayurveda) sees every new guest before any therapy. Our oils are cooked in the house kitchen every week.</p>
          <div className="mt-8"><L.Team items={[{ name: "Dr. Lakshmi Menon", role: "Resident vaidya" }, { name: "Anjana Nair", role: "Senior therapist" }]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>What our guests say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Seven days of shirodhara and I slept like I did as a child.", "Ananya R."], ["Dr. Menon spent forty minutes on my consultation and was honest about what Ayurveda could do.", "Farah S."], ["The oil kitchen, the courtyard at dusk, the lamp being lit. We've booked again.", "Neha & Arjun"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need a consultation first?", "Yes, for every new guest. 30 minutes with Dr. Menon, ₹800."], ["What do I wear?", "We provide a cotton garment and a robe. Oil can stain, so leave good clothes in the locker."], ["Is there parking?", "Paid parking near the beach, three minutes' walk away."], ["How do I cancel?", "24 hours' notice for therapies, 21 days for retreats, for a full refund."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Book a consultation"
        sub="In person or by video. We'll call to confirm your time."
        fields={[...nameFields, { name: "interest", label: "Interested in", type: "select", options: ["Consultation", "Abhyanga", "Shirodhara", "Udvartana", "Mukha Lepam", "Retreat"], half: true }, { name: "date", label: "Preferred date", type: "date", required: true, half: true }, { name: "notes", label: "Health conditions or medicines (optional)", type: "textarea", rows: 3 }]}
        submit="Request booking"
        success="We'll call you to confirm your consultation."
      />
    </L.Root>
  );
}
