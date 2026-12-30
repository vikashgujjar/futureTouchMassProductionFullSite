import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Verdant Landscapes — a landscape design studio in Pune. Realistic one-page site: services, design fees and care plans, the native-first approach, reviews, FAQ and an enquiry form. Fraunces + Instrument Sans, terracotta. */

const p = getPhotos("home-service-04");
const L = realLanding({
  name: "Verdant",
  sub: "Landscape design · Pune",
  links: [{ label: "Services", href: "#services" }, { label: "Fees", href: "#fees" }, { label: "Approach", href: "#approach" }, { label: "FAQ", href: "#faq" }],
  cta: "Enquire about a garden",
  head: "font-fraunces",
  body: "font-instrument-sans",
  colors: { ac: "#9a4f2c", acDark: "#7f4024", ink: "#24201b", bg: "#ffffff", soft: "#f6f0ea", dark: "#24201b" },
  radius: "4px",
  button: "999px",
  phone: "+91 20 2588 4410",
  whatsapp: true,
  address: "Studio 3, ITI Road, Aundh, Pune 411007",
  hours: [["Studio", "Mon – Fri, 10 am – 6 pm"], ["Site visits", "Mon – Sat, by appointment"], ["Garden care", "Visits Mon – Sat"]],
  email: "studio@verdant.in",
  legal: "Verdant Landscapes",
});

export default function HomeService04() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Landscape design studio · Pune"} title={"Native gardens that ask for less water every year."} text={"Garden design, rain gardens and care plans for homes, farmhouses and estates, built on a soil test and tended for the first two years."} photo={p.gallery[3]} actions={<><L.Btn href="#contact">{"Enquire about a garden"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call the studio"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"What we do"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Garden design", text: "A layout and planting plan built on a soil test and a study of sun and shade.", meta: "From ₹45,000", photo: p.gallery[0] }, { title: "Native planting", text: "Plants that belong here: frangipani, curry leaf, vetiver and jasmine.", meta: "Part of every design", photo: p.gallery[4] }, { title: "Rain gardens", text: "Planted hollows that slow monsoon run-off and soak water into the ground.", meta: "Quoted after site visit", photo: p.gallery[2] }, { title: "Garden care", text: "Fortnightly or weekly visits by our own gardeners, season by season.", meta: "From ₹4,500 a month", photo: p.gallery[1] }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><L.H2 sub={"Design fees exclude the build. Plants, stone, soil and labour are quoted separately after the design is agreed."}>{"Fees"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Garden design", "Up to 2,000 sq ft", "From ₹45,000"], ["Garden design", "2,000 – 10,000 sq ft", "Quoted after site visit"], ["Farmhouse & estate design", "Master plan and planting", "Quoted after site visit"], ["Fortnightly care", "Pruning, weeding, feeding, pest checks", "₹4,500 a month"], ["Weekly care", "Everything fortnightly plus mowing and seasonal planting", "₹7,800 a month"], ["Estate care", "Resident gardener and monthly designer visits", "On request"]]} /></div><div className="mt-14"><L.H2>{"A gardener for every season"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Season"}</th><th scope="col" className="px-4 py-3 font-semibold">{"What we do"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Spring · Feb – Apr"}</th><td className="px-4 py-3 opacity-80">{"Mulching, pruning flowering shrubs, first irrigation checks"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Monsoon · Jun – Sep"}</th><td className="px-4 py-3 opacity-80">{"Rain-garden upkeep, planting saplings, clearing drains"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Autumn · Oct – Nov"}</th><td className="px-4 py-3 opacity-80">{"Seed collection, reshaping grasses, turning compost"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Winter · Dec – Jan"}</th><td className="px-4 py-3 opacity-80">{"Tree surgery, lawn aeration and planning the year ahead"}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="approach" tone="white"><L.Split photo={p.tall}><L.H2>{"Native first, thirsty last"}</L.H2><div className="mt-6"><L.Ticks items={["Native grasses and shrubs that survive April heat", "Rain gardens that slow monsoon run-off", "Trees chosen for the shade they'll give in fifteen years", "Fewer species, planted in bigger drifts", "Gardens that need less water every year"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["Three years on, the meadow needs half the water our old lawn did, and the birds are back.", "Client, Lonavala"], ["They told us honestly which of our ideas wouldn't survive the summer. Glad we listened.", "Client, Baner"], ["The fortnightly team is careful and always explains what they're doing.", "Client, Koregaon Park"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What does a design cost?", "From ₹45,000 for gardens up to 2,000 sq ft. Larger gardens and estates are quoted after a site visit."], ["How long does a garden take?", "Design takes three to six weeks; the build depends on size and season."], ["Why native plants?", "They cope with our heat and monsoon, need less water and support local wildlife."], ["Do you look after the garden afterwards?", "Yes, every garden we build gets two years of aftercare, and care plans after that."]]} /></div></L.Section>
      <L.Contact title={"Enquire about a garden"} sub={"Tell us where the garden is and what you imagine. Our design team replies within three working days."} fields={[...nameFields, {"name": "service", "label": "I'm interested in", "type": "select", "half": true, "options": ["Garden design", "Native planting", "Rain gardens", "Garden care"]}, {"name": "size", "label": "Garden size", "type": "select", "half": true, "options": ["Under 2,000 sq ft", "2,000 – 10,000 sq ft", "Farmhouse / estate"]}]} submit={"Send enquiry"} success={"Thank you. Our design team will write back within three working days."} />
    </L.Root>
  );
}
