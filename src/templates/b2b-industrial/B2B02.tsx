import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Bharat Steel Traders — a steel stockist in Navi Mumbai. Realistic one-page site: products, stock and sizes, how ordering works, buyer feedback, FAQ and a bulk-enquiry form. Barlow Condensed + Rubik, hazard yellow. */

const p = getPhotos("b2b-02");
const L = realLanding({
  name: "Bharat Steel",
  sub: "Steel stockist · Since 1978",
  links: [{ label: "Products", href: "#products" }, { label: "Stock", href: "#stock" }, { label: "Ordering", href: "#ordering" }, { label: "FAQ", href: "#faq" }],
  cta: "Get today's rate",
  head: "font-barlow-condensed font-bold uppercase",
  body: "font-rubik",
  colors: { ac: "#facc15", acDark: "#eab308", ink: "#111111", bg: "#ffffff", soft: "#f4f4f2", dark: "#111111", onAc: "#111111" },
  radius: "2px",
  button: "2px",
  phone: "+91 22 2757 1100",
  whatsapp: true,
  address: "Plot D-112, Steel Market, Kalamboli, Navi Mumbai 410218",
  hours: [["Mon – Sat", "9 am – 7 pm"], ["Yard loading", "8 am – 8 pm"], ["Rate updates", "Every morning by 10:30"]],
  email: "sales@bharatsteel.in",
  legal: "Bharat Steel Traders",
  header: "dark",
});

export default function B2B02() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Since 1978 · Kalamboli Steel Market, Navi Mumbai"} title={"Steel. By the tonne."} text={"TMT, plates, coils, structurals, pipes and sheets with mill test certificates, cut to size and delivered across Maharashtra and Gujarat."} photo={p.cta} actions={<><L.Btn href="#contact">{"Get today's rate"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call the desk"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="products" tone="white">
        <L.H2>{"Products & processing"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Plates & coils", text: "HR, CR and chequered plates and coils, cut to size.", meta: "1.6 – 100 mm", photo: p.s.materials }, { title: "Pipes & tubes", text: "ERW, seamless and GI pipes and hollow sections.", meta: "½ in – 24 in", photo: p.gallery[4] }, { title: "Structurals", text: "Beams, channels, angles and flats.", meta: "IS 2062", photo: p.cta }, { title: "TMT bars", text: "TMT bars from 8 to 32 mm, cut and bent on request.", meta: "Fe-550D", photo: p.gallery[0] }, { title: "Processing", text: "Plasma cutting, shearing, slitting and drilling.", meta: "In our yard", photo: p.s.factory }]} /></div>
      </L.Section>
      <L.Section id="stock" tone="soft"><L.H2>{"What we stock"}</L.H2><div className="mt-8"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Product"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Sizes / grade"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"TMT bars Fe-550D"}</th><td className="px-4 py-3 opacity-80">{"8–32 mm"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"HR coil"}</th><td className="px-4 py-3 opacity-80">{"IS 2062 E250, 1.6 – 12 mm"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"MS plate"}</th><td className="px-4 py-3 opacity-80">{"5–100 mm, including chequered"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"MS angles, channels & beams"}</th><td className="px-4 py-3 opacity-80">{"IS 2062"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"ERW & GI pipe"}</th><td className="px-4 py-3 opacity-80">{"IS 1239, ½ in – 24 in"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"GP sheet"}</th><td className="px-4 py-3 opacity-80">{"0.5 mm and up, Z120"}</td></tr></tbody></table></div><p className="mt-4 text-sm opacity-70">{"Rates change daily with the market. Ask for today's firm rate, ex-yard Kalamboli, excluding GST."}</p></div></L.Section>
      <L.Section id="ordering" tone="white"><L.H2>{"How ordering works"}</L.H2><div className="mt-8"><L.Ticks cols items={["Send your list: Products, sizes and tonnes, by form, phone or WhatsApp.", "Firm rate: We WhatsApp a firm rate within 2 working hours.", "Cut & load: Plasma cut, sheared or bent to size in our yard.", "Deliver: Our own trucks, with crane unloading at site."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our buyers"}</L.H2><div className="mt-10"><L.Reviews items={[["Rate on WhatsApp by 11, material at our Panvel site by evening.", "Site engineer, residential builder"], ["Plates cut to our drawing, so no scrap at site.", "Fabricator, Taloja"], ["Forty-five years of dealing and the weights always match the bill.", "Contractor, Thane"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Why don't you show prices?", "Steel rates change daily with the market. We WhatsApp a firm rate within 2 working hours."], ["Are rates ex-yard?", "Yes, ex-yard Kalamboli, excluding GST. Delivery is quoted separately."], ["How fast can you deliver?", "Same day within the city for orders confirmed before 12 noon, 24–48 hours within the state and 3–6 days pan-India through insured transport partners."], ["Do you give mill test certificates?", "Yes, with every lot."]]} /></div></L.Section>
      <L.Contact title={"Bulk enquiry"} sub={"Firm rates by WhatsApp within 2 working hours. Ask for our sales head, Rakesh Agarwal."} fields={[...nameFields, {"name": "company", "label": "Company / site", "type": "text", "half": true}, {"name": "product", "label": "Product", "type": "select", "half": true, "options": ["Plates & coils", "Pipes & tubes", "Structurals", "TMT bars", "Processing"]}]} submit={"Get firm rate"} success={"Enquiry received. Our sales desk will WhatsApp you a firm rate within 2 working hours."} />
    </L.Root>
  );
}
