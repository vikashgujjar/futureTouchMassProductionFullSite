import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Lumière Skin & Spa — a dermatologist-led skin clinic in Aundh. Realistic one-page site: treatments with downtime
   and prices, first visit, doctors, reviews. Cormorant Garamond + Figtree, white and slate blue. */

const p = getPhotos("beauty-salon-07");
const L = realLanding({
  name: "Lumière",
  sub: "Skin clinic & spa · Aundh",
  links: [{ label: "Treatments", href: "#treatments" }, { label: "First visit", href: "#visit" }, { label: "Doctors", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Book analysis",
  head: "font-cormorant font-semibold",
  body: "font-figtree",
  colors: { ac: "#3d6680", acDark: "#2f5167", ink: "#17212b", bg: "#ffffff", soft: "#eef2f6", dark: "#17212b" },
  radius: "10px",
  phone: "+91 20 6711 2233",
  address: "4th floor, ITI Road, Aundh, Pune 411007",
  hours: [["Monday – Saturday", "10 am – 8 pm"], ["Sunday", "Closed"]],
  email: "care@lumiereskin.in",
  legal: "Lumière Skin Clinic Private Limited",
});

const treatments: [string, string, string, string][] = [["Hydra Infusion facial", "60 min", "None", "₹6,500"], ["Chemical peel (medical)", "30 min", "1–3 days", "₹3,800"], ["RF Microneedling", "75 min", "2–3 days", "₹12,000"], ["Lymphatic sculpt massage", "50 min", "None", "₹4,200"]];

export default function BeautySalon07() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Dermatologist-led skin clinic · Aundh, Pune"
        title="Skin treatments with a doctor's plan."
        text="A skin scan and dermatologist consultation first, then a written plan with sessions, downtime and prices. No upselling."
        photos={[p.hero]}
        actions={<><L.Btn href="#contact">Book a skin analysis</L.Btn><L.Btn href="#treatments" kind="outline">Treatments</L.Btn></>}
      />
      <L.Facts items={[["Skin analysis ₹500", "Adjusted against your first treatment"], ["Written treatment plans", "Reviewed by our dermatologists"], ["Mon – Sat, 10 am – 8 pm", "4th floor, ITI Road, Aundh"]]} />
      <L.Section id="treatments" tone="soft">
        <L.H2 sub="Courses of 3 or 6 sessions cost less per session.">Treatments & prices</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Hydra Infusion", text: "Cleanse, extract and hydrate. No downtime.", price: "₹6,500", meta: "60 min", photo: p.s.skin }, { title: "Medical peel", text: "Glycolic, mandelic or salicylic, chosen for your skin.", price: "₹3,800", meta: "30 min", photo: p.s.spa }, { title: "RF Microneedling", text: "For acne scars, pores and texture.", price: "₹12,000", meta: "75 min", photo: p.tall }, { title: "Lymphatic sculpt", text: "Manual drainage to de-puff and contour.", price: "₹4,200", meta: "50 min", photo: p.s.color }]} /></div>
        <div className="mt-10 overflow-x-auto rounded-[10px] bg-white">
          <table className="w-full min-w-[520px] text-left"><thead className="border-b border-[#17212b]/10 text-sm"><tr><th className="px-5 py-3 font-semibold">Treatment</th><th className="px-5 py-3 font-semibold">Time</th><th className="px-5 py-3 font-semibold">Downtime</th><th className="px-5 py-3 font-semibold">Price</th></tr></thead><tbody>{treatments.map((r) => <tr key={r[0]} className="border-t border-[#17212b]/10">{r.map((c, i) => <td key={c} className={`px-5 py-3 ${i ? "opacity-75" : "font-semibold"}`}>{c}</td>)}</tr>)}</tbody></table>
        </div>
      </L.Section>
      <L.Section id="visit" tone="white">
        <L.Split photo={p.about}>
          <L.H2>Your first visit</L.H2>
          <ol className="mt-6 space-y-4">{[["Skin scan", "Imaging and a look under magnification."], ["Consultation", "Our dermatologist explains what the scan shows."], ["Written plan", "Sessions, timelines and prices on paper."], ["Treatment", "Start the same day, or when it suits you."]].map(([t, x], i) => <li key={t} className="flex gap-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#3d6680] text-sm font-semibold text-white">{i + 1}</span><span><b className="font-semibold">{t}</b><br /><span className="opacity-70">{x}</span></span></li>)}</ol>
        </L.Split>
      </L.Section>
      <L.Section id="team" tone="soft">
        <L.H2>Doctors and therapists</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Dr. Neha Deshpande", role: "MD Dermatology · Founder" }, { name: "Dr. Anjali Joshi", role: "Aesthetic physician" }, { name: "Shalini Rao", role: "Lead skin therapist" }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What patients say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Three sessions of RF microneedling and my acne scars are genuinely softer.", "Priyanka M."], ["The skin scan showed me exactly what was going on. No upselling, just a clear plan.", "Aditi K."], ["I book the lymphatic sculpt before every big meeting.", "Rhea S."]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need a consultation first?", "Yes. Every first visit starts with a skin scan and a dermatologist consultation."], ["Is there downtime?", "Facials and massage have none. Peels and microneedling can leave redness for 1–3 days."], ["Are treatments safe for darker skin?", "Yes. Settings are chosen for Indian skin, with extra care around pigmentation."], ["Can I get a refund on a package?", "Unused sessions can be refunded within 6 months of purchase."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a skin analysis"
        sub="₹500, adjusted against your first treatment. Our front desk will call to confirm a time."
        note="Lift access to the 4th floor."
        fields={[...nameFields, { name: "concern", label: "Main concern", type: "select", options: ["Acne & congestion", "Pigmentation", "Fine lines", "Dull & dehydrated", "Other"], half: true }, { name: "date", label: "Preferred date", type: "date", required: true, half: true }, { name: "notes", label: "Medication or pregnancy (optional)", type: "textarea", rows: 3 }]}
        submit="Request appointment"
        success="Our front desk will call you to confirm a time."
      />
    </L.Root>
  );
}
