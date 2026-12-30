import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Studio Nest Interiors — an interior design studio in Mumbai. Realistic one-page site: services, packages with prices, the workshop, reviews, FAQ and a consultation form. Gloock + Hanken Grotesk, olive. */

const p = getPhotos("home-service-05");
const L = realLanding({
  name: "Studio Nest",
  sub: "Interior design · Mumbai",
  links: [{ label: "Services", href: "#services" }, { label: "Packages", href: "#packages" }, { label: "Workshop", href: "#workshop" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a consultation",
  head: "font-gloock",
  body: "font-hanken",
  colors: { ac: "#4d5b3a", acDark: "#3d482e", ink: "#22231e", bg: "#ffffff", soft: "#f1f2ec", dark: "#22231e" },
  radius: "2px",
  button: "2px",
  phone: "+91 22 2648 7700",
  whatsapp: true,
  address: "Pali Hill, Bandra West, Mumbai 400050",
  hours: [["Studio", "Mon – Sat, 10:30 am – 7 pm"], ["Home visits", "By appointment"], ["Workshop", "Bhiwandi, visits by appointment"]],
  email: "hello@studionest.in",
  legal: "Studio Nest Interiors",
});

export default function HomeService05() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Interior design · Bandra, Mumbai"} title={"Homes with a point of view."} text={"Full homes, single rooms and kitchens designed by architects, with sofas, beds and joinery built in our own workshop to fit your space."} photos={[p.gallery[0], p.hero, p.gallery[4]]} actions={<><L.Btn href="#contact">{"Book a consultation"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the studio"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"What we design"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Full home", text: "Full design, kitchen, wardrobes, furniture and site supervision for 2–3 BHK homes.", meta: "From ₹15 lakh", photo: p.about }, { title: "Single room", text: "A living room, bedroom or study: concept, 3D views, furniture and styling.", meta: "From ₹4 lakh", photo: p.gallery[2] }, { title: "Kitchens", text: "Islands, tall pantry pull-outs and wet kitchens behind pocket doors.", meta: "From ₹6 lakh", photo: p.gallery[0] }, { title: "Custom furniture", text: "Sofas, beds, dining tables and storage made to fit your room.", meta: "Quoted per piece", photo: p.gallery[3] }]} /></div>
      </L.Section>
      <L.Section id="packages" tone="soft"><L.H2 sub={"Indicative, excluding civil work. Your final quote follows a site visit and measured survey."}>{"Packages"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Single room", "Concept, 3D views, furniture and styling", "From ₹4 lakh"], ["Modular kitchen", "Design, cabinets, counters and fittings", "From ₹6 lakh"], ["Full home (2–3 BHK)", "Full design, kitchen, wardrobes and site supervision", "From ₹15 lakh"], ["Villa", "Architect tie-up, custom joinery and art curation", "On request"], ["Design fee", "On the project value", "8–10%"]]} /></div><div className="mt-14"><L.H2>{"Recent projects"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Project"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Size"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Budget"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Time"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Bandra living room"}</th><td className="px-4 py-3 opacity-80">{"1,450 sq ft apartment"}</td><td className="px-4 py-3 opacity-80">{"₹28 lakh"}</td><td className="px-4 py-3 opacity-80">{"14 weeks"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Quiet primary bedroom"}</th><td className="px-4 py-3 opacity-80">{"Single room"}</td><td className="px-4 py-3 opacity-80">{"₹9 lakh"}</td><td className="px-4 py-3 opacity-80">{"8 weeks"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Ten-seater dining for a joint family"}</th><td className="px-4 py-3 opacity-80">{"Dining room"}</td><td className="px-4 py-3 opacity-80">{"₹6 lakh"}</td><td className="px-4 py-3 opacity-80">{"6 weeks"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Island kitchen with a wet kitchen"}</th><td className="px-4 py-3 opacity-80">{"Kitchen"}</td><td className="px-4 py-3 opacity-80">{"₹14 lakh"}</td><td className="px-4 py-3 opacity-80">{"10 weeks"}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="workshop" tone="white"><L.Split photo={p.gallery[3]}><L.H2>{"We make the furniture too"}</L.H2><div className="mt-6"><L.Ticks items={["Sofas, beds and joinery built in our own workshop", "Built to fit your room, not a catalogue size", "Restoring and reupholstering pieces you love", "Ten-year warranty on modular kitchens and wardrobes", "One-year warranty on all site work"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["They designed around my grandmother's rosewood cabinet. It's the heart of the room now.", "Client, Bandra"], ["Handed over in ten weeks as promised, and the snag list was closed in two.", "Client, Khar"], ["The sofa they built fits the bay window exactly. Nothing from a shop would have.", "Client, Juhu"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What does a project cost?", "Single rooms from ₹4 lakh, kitchens from ₹6 lakh and full homes from ₹15 lakh, excluding civil work. The design fee is 8–10%."], ["How do payments work?", "In stages set out in your contract, starting with 10% of the design fee."], ["How long does a 2BHK take?", "About 10 weeks from design sign-off to handover."], ["Is there a warranty?", "Ten years on modular kitchens and wardrobes, and one year on all site work."]]} /></div></L.Section>
      <L.Contact title={"Let's talk about your home"} sub={"A designer will call within two working days to set up a home visit."} fields={[...nameFields, {"name": "project", "label": "Project", "type": "select", "half": true, "options": ["Full home", "Single room", "Kitchen", "Custom furniture"]}, {"name": "budget", "label": "Budget", "type": "select", "half": true, "options": ["₹4 – 10 lakh", "₹10 – 25 lakh", "₹25 – 50 lakh", "₹50 lakh+"]}]} submit={"Request a consultation"} success={"Thank you. A designer will call within two working days to set up a home visit."} />
    </L.Root>
  );
}
