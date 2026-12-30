import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Shree Textile Mills — an integrated textile mill and exporter. Realistic one-page site: fabrics, range with minimums, fibre-to-roll process, buyer feedback, FAQ and a trade enquiry form. Cormorant + Manrope, maroon. */

const p = getPhotos("b2b-05");
const L = realLanding({
  name: "Shree Textile Mills",
  sub: "Spinning · Weaving · Export · Since 1952",
  links: [{ label: "Fabrics", href: "#fabrics" }, { label: "Range", href: "#range" }, { label: "Process", href: "#process" }, { label: "FAQ", href: "#faq" }],
  cta: "Request swatch cards",
  head: "font-cormorant font-semibold",
  body: "font-manrope",
  colors: { ac: "#7f1d1d", acDark: "#661717", ink: "#221a18", bg: "#ffffff", soft: "#f6efec", dark: "#221a18" },
  radius: "2px",
  button: "2px",
  phone: "+91 22 2201 8890",
  address: "Industrial Estate, Ichalkaranji, Maharashtra 416115",
  hours: [["Export desk", "Mon – Sat, 10 am – 6:30 pm IST"], ["Mill", "3 shifts"], ["Swatch cards", "Sent within 2 working days"]],
  email: "export@shreetextilemills.com",
  legal: "Shree Textile Mills",
});

export default function B2B05() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Textile mill & exporter · Since 1952"} title={"Cotton shirtings and home textiles, woven in Ichalkaranji."} text={"An integrated mill with spinning, weaving, dyeing and finishing, supplying buying houses, garment exporters and home-textile brands."} photos={[p.gallery[1], p.gallery[3], p.gallery[4]]} actions={<><L.Btn href="#contact">{"Request swatch cards"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the export desk"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="fabrics" tone="white">
        <L.H2>{"Our fabric range"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Cotton shirtings", text: "40s to 120s poplin, oxford, dobby and twill.", meta: "From 3,000 m", photo: p.gallery[1] }, { title: "Dyed yarns", text: "Combed cotton 20s to 80s, dyed to shade.", meta: "From 500 kg", photo: p.gallery[4] }, { title: "Home textiles", text: "Sateen and percale sheeting, upholstery and drapery.", meta: "From 2,000 m", photo: p.gallery[0] }, { title: "Greige fabric", text: "Loom-state fabric for processors.", meta: "From 10,000 m", photo: p.gallery[3] }]} /></div>
      </L.Section>
      <L.Section id="range" tone="soft"><L.H2 sub={"Minimum order quantities shown. Price lists are sent with swatch cards."}>{"Fabric range"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Cotton shirtings", "40s – 120s: poplin, oxford, dobby", "From 3,000 m"], ["Dyed yarns", "Combed cotton 20s – 80s, dyed to shade", "From 500 kg"], ["Home textiles", "Sheeting, upholstery and drapery", "From 2,000 m"], ["Greige fabric", "Loom-state for processors", "From 10,000 m"]]} /></div><div className="mt-14"><L.H2>{"Our story"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Year"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Milestone"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"1952"}</th><td className="px-4 py-3 opacity-80">{"Seth Ramnath Agarwal starts with 24 handlooms and a single dye vat in Bhiwandi"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"1970s"}</th><td className="px-4 py-3 opacity-80">{"Power looms and the first shipment of grey cloth abroad"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"1990s"}</th><td className="px-4 py-3 opacity-80">{"Spinning and processing added at Ichalkaranji, 60,000 spindles"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"2010s"}</th><td className="px-4 py-3 opacity-80">{"380 air-jet looms running three shifts"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Today"}</th><td className="px-4 py-3 opacity-80">{"Exporting shirtings, yarns and home textiles worldwide"}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="process" tone="white"><L.H2>{"Fibre to finished roll"}</L.H2><div className="mt-8"><L.Ticks cols items={["Spinning: Combed cotton yarn, 30s to 100s count.", "Weaving: 380 air-jet looms running three shifts.", "Dyeing & finishing: Reactive and vat dyes, mercerising and sanforising, with an effluent treatment plant.", "Inspection: Four-point fabric inspection on every roll."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our buyers"}</L.H2><div className="mt-10"><L.Reviews items={[["Shade consistency across lots is why we've stayed for years.", "Sourcing manager, shirting brand"], ["Swatch cards arrived in two days, and the price list was clear.", "Buyer, buying house, Bengaluru"], ["Reliable inspection reports on every roll.", "Quality head, home-textile exporter"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Who do you supply?", "Buying houses, garment exporters, shirting brands, home-textile exporters and uniform makers."], ["What are your export terms?", "FOB Nhava Sheva or CIF, by letter of credit or advance payment."], ["How do I get swatches?", "Send a trade enquiry; swatch cards and a price list follow within two working days."], ["How is fabric inspected?", "Every roll passes a four-point inspection before packing."]]} /></div></L.Section>
      <L.Contact title={"Trade enquiry"} sub={"Swatch cards and price lists for buying houses, garment exporters and home-textile brands."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "country", "label": "Country", "type": "text", "half": true}]} submit={"Request swatch card"} success={"Thank you. Our export desk will send swatch cards and a price list within two working days."} />
    </L.Root>
  );
}
