import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Keystone Realty Advisors — a private property advisor in Mumbai. Realistic one-page site: services, selected residences with prices, how the firm works, client feedback, FAQ and a viewing form. Bodoni Moda and Manrope, deep green. */

const p = getPhotos("professional-09");
const L = realLanding({
  name: "Keystone",
  sub: "Private property advisory · Since 2006",
  links: [{ label: "Services", href: "#services" }, { label: "Residences", href: "#residences" }, { label: "Approach", href: "#approach" }, { label: "FAQ", href: "#faq" }],
  cta: "Arrange a viewing",
  head: "font-bodoni font-medium",
  body: "font-manrope",
  colors: { ac: "#1f3a33", acDark: "#162a25", ink: "#16201d", bg: "#f6f3ee", soft: "#ebe6dc", dark: "#16201d", onAc: "#ffffff" },
  radius: "0px",
  button: "0px",
  phone: "+91 22 6655 4400",
  address: "Keystone House, Nepean Sea Road, Mumbai 400006",
  hours: [["Office", "Mon – Sat, 10 am – 7 pm"], ["Viewings", "By appointment only"], ["Enquiries", "A partner replies within one business day"]],
  email: "private@keystone.in",
  legal: "Keystone Realty Advisors LLP",
  header: "dark",
});

export default function Professional09() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Keystone Realty Advisors · Mumbai, since 2006"} title={"Exceptional homes, bought and sold privately."} text={"Buyer representation, discreet sales and portfolio advice in Mumbai, Alibaug, Lonavala and Goa."} photo={p.gallery[3]} actions={<><L.Btn href="#contact">{"Arrange a viewing"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call a partner"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"Services"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Buyer representation", text: "Off-market search, due diligence and negotiation on your behalf.", meta: "For buyers", photo: p.gallery[0] }, { title: "Discreet sales", text: "Private marketing to a vetted circle of qualified buyers.", meta: "For sellers", photo: p.gallery[2] }, { title: "Portfolio advisory", text: "Yield analysis and exits for family offices and NRIs.", meta: "Family offices & NRIs", photo: p.gallery[5] }]} /></div>
      </L.Section>
      <L.Section id="residences" tone="soft"><L.H2>{"Selected residences"}</L.H2><div className="mt-8"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Residence"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Location"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Size"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Price"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Villa Serein"}</th><td className="px-4 py-3 opacity-80">{"Alibaug"}</td><td className="px-4 py-3 opacity-80">{"9,200 sq ft"}</td><td className="px-4 py-3 opacity-80">{"₹28 Cr"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"The Glass House"}</th><td className="px-4 py-3 opacity-80">{"Lonavala"}</td><td className="px-4 py-3 opacity-80">{"6,800 sq ft"}</td><td className="px-4 py-3 opacity-80">{"₹16.5 Cr"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Casa Azul"}</th><td className="px-4 py-3 opacity-80">{"Assagao, Goa"}</td><td className="px-4 py-3 opacity-80">{"7,400 sq ft"}</td><td className="px-4 py-3 opacity-80">{"₹19 Cr"}</td></tr></tbody></table></div><p className="mt-4 text-sm opacity-70">{"Further details, plans and viewings on request."}</p></div></L.Section>
      <L.Section id="approach" tone="white"><L.Split photo={p.gallery[4]}><L.H2>{"Advisory, not brokerage"}</L.H2><div className="mt-6"><L.Ticks items={["One advisor, one client, one side of the table", "Fees agreed up front, never split with the other party", "Off-market search by introduction", "Title checks and negotiation handled with your lawyers", "Every enquiry handled in confidence by a partner"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["They showed us four houses, not forty. We bought the third.", "Buyer, Alibaug"], ["Our home sold without a single public listing.", "Seller, South Mumbai"], ["Imran handled everything while we were in London.", "NRI buyer, Goa"]]} /></div><div className="mt-14"><L.H2>{"Your advisors"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Raghav Malhotra", role: "Founding Partner", photo: p.team[0] }, { name: "Karan Shetty", role: "Partner, Goa & Alibaug", photo: p.team[1] }, { name: "Imran Kazi", role: "Partner, NRI Desk", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How do you charge?", "Fees are agreed in writing before we start, and are never split with the other party."], ["Can I visit a home without an appointment?", "No. Viewings are by appointment only and accompanied by a partner."], ["Will my enquiry be kept confidential?", "Yes. Every enquiry is handled by a partner, and we never share your details without your permission."]]} /></div></L.Section>
      <L.Contact title={"Arrange a private viewing"} sub={"All enquiries are handled in confidence by a partner. Viewings are by appointment only."} fields={[...nameFields, {"name": "interest", "label": "Interest", "type": "select", "half": true, "options": ["Buyer representation", "Discreet sales", "Portfolio advisory"]}, {"name": "budget", "label": "Budget", "type": "select", "half": true, "options": ["₹10 – 20 Cr", "₹20 – 50 Cr", "₹50 Cr +"]}]} submit={"Request appointment"} success={"Thank you. A partner will contact you personally within one business day."} />
    </L.Root>
  );
}
