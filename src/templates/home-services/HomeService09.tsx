import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* PaintPerfect — a painting company in Kochi. Realistic one-page site: services, per-sq-ft prices, the process, reviews, FAQ and a colour-consult form. Syne + Manrope, sea blue. */

const p = getPhotos("home-service-09");
const L = realLanding({
  name: "PaintPerfect",
  sub: "Painting · Kochi",
  links: [{ label: "Services", href: "#services" }, { label: "Prices", href: "#prices" }, { label: "Process", href: "#process" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a colour consult",
  head: "font-syne font-bold",
  body: "font-manrope",
  colors: { ac: "#0369a1", acDark: "#025683", ink: "#0f1a24", bg: "#ffffff", soft: "#ecf4f9", dark: "#0f1a24" },
  radius: "10px",
  button: "999px",
  phone: "+91 484 300 5566",
  whatsapp: true,
  address: "MG Road, Ernakulam, Kochi 682016",
  hours: [["Mon – Sat", "9 am – 7 pm"], ["Colour consults", "By appointment"], ["Site work", "9 am – 6 pm"]],
  email: "hello@paintperfect.in",
  legal: "PaintPerfect Painting Services",
});

export default function HomeService09() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"House painting · Kochi"} title={"Your walls, in the colour you actually wanted."} text={"Interior and exterior painting with a free colour consult, test patches on your wall, dust-free sanding and furniture covered."} photos={[p.tall, p.hero, p.gallery[2]]} actions={<><L.Btn href="#contact">{"Book a colour consult"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"Services"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Interior painting", text: "Putty touch-ups, primer and two coats of low-VOC emulsion.", meta: "₹22 / sq ft", photo: p.tall }, { title: "Exterior & waterproofing", text: "Elastomeric coatings chosen for Kerala's monsoon.", meta: "₹34 / sq ft", photo: p.cta }, { title: "Textures & accent walls", text: "Lime plaster, Venetian and stencilled feature walls.", meta: "₹90 / sq ft", photo: p.gallery[2] }, { title: "Wood & metal finishes", text: "PU polish for doors and furniture, enamel for grilles and gates.", meta: "₹45 / sq ft", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"Prices"}</L.H2><div className="mt-6"><L.PriceList items={[["Interior painting", "Putty touch-ups, primer and two coats", "₹22 / sq ft"], ["Exterior & waterproofing", "Elastomeric coatings for the monsoon", "₹34 / sq ft"], ["Wood & metal finishes", "PU polish for doors, enamel for grilles and gates", "₹45 / sq ft"], ["Textures & accent walls", "Lime plaster, Venetian and stencils", "₹90 / sq ft"]]} note={"Labour and two coats of premium emulsion, with furniture covering included. Your fixed quote follows the consult visit."} /></div></div><div><L.H2>{"Pick your finish"}</L.H2><div className="mt-6"><L.PriceList items={[["Matte", "Hides wall flaws, good for bedrooms", "₹18 / sq ft"], ["Eggshell", "A soft sheen that wipes clean easily", "₹22 / sq ft"], ["Satin", "Durable for kitchens and children's rooms", "₹26 / sq ft"], ["Texture", "Hand-trowelled feature walls", "₹90 / sq ft"]]} note={""} /></div></div></div></L.Section>
      <L.Section id="process" tone="white"><L.H2>{"The PaintPerfect way"}</L.H2><div className="mt-8"><L.Ticks cols items={["Colour consult: A consultant visits with 40 sample pots and tests your shortlist on the wall.", "Prep & protect: Furniture moved and wrapped, floors covered, cracks filled and sanded dust-free.", "Paint: Primer and two finish coats by a trained crew, checked daily by a supervisor.", "Clean & inspect: We clean up, put furniture back and walk the rooms with you."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our customers"}</L.H2><div className="mt-10"><L.Reviews items={[["The sample patches saved us from a colour we'd have hated in our light.", "Anjali, Kakkanad"], ["No dust, no smell, and they put every piece of furniture back where it was.", "Thomas, Edappally"], ["Our exterior has been through two monsoons with no damp patches.", "Fathima, Aluva"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How long does a 2BHK repaint take?", "Four to five days, including masking, putty, primer and two coats."], ["Can I see colours on my wall first?", "Yes, we paint free sample patches of up to three shades before you decide."], ["Is the paint low-odour?", "Yes. We use low-VOC emulsions, so most families stay home during the work."], ["What warranty do you give?", "One year on interiors and five years on exterior waterproofing."]]} /></div></L.Section>
      <L.Contact title={"Book a free colour consult"} sub={"Fixed quote after the visit. Your consultant will call to fix a time within 24 hours."} fields={[...nameFields, {"name": "job", "label": "Job", "type": "select", "half": true, "options": ["Interior painting", "Exterior & waterproofing", "Textures & accent walls", "Wood & metal finishes", "Office or shop"]}, {"name": "size", "label": "Home size", "type": "select", "half": true, "options": ["1 BHK", "2 BHK", "3 BHK", "4 BHK+", "Office / shop"]}]} submit={"Book consult"} success={"Booked. Your consultant will call to fix a visit within 24 hours."} />
    </L.Root>
  );
}
