import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Canvas Art Studio — an art studio in Chennai. Realistic one-page site: classes, this month's workshops with prices, the kids' club, student feedback, FAQ and a booking form. Fraunces and Nunito, teal. */

const p = getPhotos("academy-05");
const L = realLanding({
  name: "Canvas",
  sub: "Art classes & workshops · Adyar, Chennai",
  links: [{ label: "Classes", href: "#classes" }, { label: "Workshops", href: "#workshops" }, { label: "Kids' club", href: "#kids" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a seat",
  head: "font-fraunces font-semibold",
  body: "font-nunito",
  colors: { ac: "#0f766e", acDark: "#0b5c56", ink: "#16201f", bg: "#fdfbf6", soft: "#eef5f2", dark: "#16201f", onAc: "#ffffff" },
  radius: "18px",
  button: "999px",
  phone: "+91 98402 31175",
  whatsapp: true,
  address: "2nd floor, 14 Besant Avenue, Adyar, Chennai 600020",
  hours: [["Tue – Fri", "11 am – 9 pm"], ["Sat – Sun", "9 am – 7 pm"], ["Monday", "Closed"]],
  email: "hello@canvasartstudio.in",
  legal: "Canvas Art Studio",
});

export default function Academy05() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Canvas Art Studio · Adyar, Chennai"} title={"Weekend art workshops, all materials included."} text={"Watercolour, acrylics, sketching and clay for grown-ups and kids, from ₹1,200 a class. No talent required."} photos={[p.gallery[1]]} actions={<><L.Btn href="#contact">{"Book a seat"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the studio"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="classes" tone="white">
        <L.H2>{"Classes"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Watercolour", text: "Washes, layering and loose florals, from your very first stroke.", meta: "₹1,800 · 3 hours", photo: p.gallery[2] }, { title: "Acrylics", text: "Acrylic pour nights and canvas painting.", meta: "₹2,200 · 2.5 hours", photo: p.gallery[1] }, { title: "Sketching & life drawing", text: "Pencil and charcoal, with a clothed life model for adults.", meta: "₹1,200 · 2 hours", photo: p.tall }, { title: "Clay", text: "Hand-building with air-dry clay, for adults and families.", meta: "Family clay days", photo: p.s.art }, { title: "Little artists club", text: "A new medium every month, for ages 5 to 12.", meta: "₹5,400 / term", photo: p.gallery[0] }]} /></div>
      </L.Section>
      <L.Section id="workshops" tone="soft"><L.H2 sub={"All materials included. Birthday art parties for up to 15 kids on request."}>{"This month's workshops"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Watercolour basics", "Saturday 10 am · 3 hours", "₹1,800"], ["Acrylic pour night", "Friday 7 pm · 2.5 hours", "₹2,200"], ["Collage & zine making", "Sunday 11 am · 3 hours", "₹1,500"], ["Life drawing (adults)", "Wednesday 7 pm · 2 hours", "₹1,200"], ["Little artists club (ages 5–12)", "Saturdays, 8-week term", "₹5,400 / term"]]} /></div><div className="mt-14"><L.H2>{"What's on your table"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Class"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Materials provided"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Watercolour"}</th><td className="px-4 py-3 opacity-80">{"Cold-press paper, a 12-pan set and round brushes"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Acrylics"}</th><td className="px-4 py-3 opacity-80">{"Canvas boards, palette knives and 8 tubes"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Sketching"}</th><td className="px-4 py-3 opacity-80">{"Graphite pencils 2H–8B, charcoal and a kneaded eraser"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Clay"}</th><td className="px-4 py-3 opacity-80">{"Air-dry clay, tools and an apron"}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="kids" tone="white"><L.Split photo={p.gallery[0]}><L.H2>{"Little artists club"}</L.H2><div className="mt-6"><L.Ticks items={["Ages 5 to 12, on Saturdays", "A new medium every month: paint, clay, print and collage", "At most 10 kids, two teachers, aprons provided", "Term-end exhibition with real frames for parents", "₹5,400 per 8-week term"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our students"}</L.H2><div className="mt-10"><L.Reviews items={[["I hadn't held a brush since school. I now have three paintings on my wall.", "Adult student, watercolour"], ["The term-end exhibition, with real frames, made my son so proud.", "Parent, Little artists club"], ["Acrylic pour night is the best Friday plan in Chennai.", "Workshop regular"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["I can't draw at all. Is that okay?", "Completely. Most of our adult students hadn't held a brush since school. We start with shapes and colour, not talent."], ["Can I take my artwork home?", "Always. Paintings dry by the end of class; clay pieces are ready to collect a week later."], ["Do you host birthday parties?", "Yes, two-hour art parties for up to 15 kids, with all materials and a take-home canvas."], ["Do I need to bring anything?", "No, all materials and aprons are provided."]]} /></div></L.Section>
      <L.Contact title={"Save me a seat"} sub={"We'll send directions and a payment link on WhatsApp."} fields={[...nameFields, {"name": "class", "label": "Class", "type": "select", "half": true, "options": ["Watercolour", "Acrylics", "Sketching & life drawing", "Clay", "Little artists club (kids)"]}, {"name": "seats", "label": "Seats", "type": "select", "half": true, "options": ["1", "2", "3", "4+"]}]} submit={"Book my seat"} success={"Yay! We'll send directions and a payment link on WhatsApp."} />
    </L.Root>
  );
}
