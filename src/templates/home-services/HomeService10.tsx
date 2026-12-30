import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* TotalHome Care — a home maintenance subscription. Realistic one-page site: plans, a comparison table, what's covered, member reviews, FAQ and a home-check form. Manrope, coral. */

const p = getPhotos("home-service-10");
const L = realLanding({
  name: "TotalHome",
  sub: "Home maintenance plans",
  links: [{ label: "Plans", href: "#plans" }, { label: "Compare", href: "#compare" }, { label: "Covered", href: "#covered" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a free home check",
  head: "font-manrope font-extrabold",
  body: "font-manrope",
  colors: { ac: "#d9542f", acDark: "#b84424", ink: "#211a17", bg: "#ffffff", soft: "#fbefe9", dark: "#211a17" },
  radius: "16px",
  button: "999px",
  phone: "+91 80 4719 3300",
  whatsapp: true,
  address: "Koramangala 5th Block, Bengaluru 560095",
  hours: [["Home managers", "8 am – 10 pm, every day"], ["Visits", "8 am – 8 pm"], ["Cities", "Bengaluru, Pune, Hyderabad"]],
  email: "care@totalhome.in",
  legal: "TotalHome Services Pvt. Ltd.",
});

export default function HomeService10() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Home maintenance plans · Bengaluru, Pune, Hyderabad"} title={"Home maintenance, on autopilot."} text={"AC servicing, plumbing, electrical, pest control and deep cleans, scheduled for you, for one monthly fee from ₹799."} photos={[p.hero]} actions={<><L.Btn href="#contact">{"Book a free home check"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="plans" tone="white">
        <L.H2>{"Plans"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Essentials", text: "For apartments: AC services, callouts and pest control.", meta: "₹799 a month", photo: p.gallery[0] }, { title: "Complete", text: "Most popular: adds quarterly deep cleans, RO and chimney service.", meta: "₹1,499 a month", photo: p.s.cleaning }, { title: "Villa", text: "For independent homes: adds garden visits, tank cleaning and painting touch-ups.", meta: "₹2,799 a month", photo: p.cta }, { title: "Free home check", text: "A technician inspects your home and recommends the right plan.", meta: "Free", photo: p.about }]} /></div>
      </L.Section>
      <L.Section id="compare" tone="soft"><L.H2>{"Compare plans"}</L.H2><div className="mt-8"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{""}</th><th scope="col" className="px-4 py-3 font-semibold">{"Essentials"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Complete"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Villa"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Monthly"}</th><td className="px-4 py-3 opacity-80">{"₹799"}</td><td className="px-4 py-3 opacity-80">{"₹1,499"}</td><td className="px-4 py-3 opacity-80">{"₹2,799"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Yearly"}</th><td className="px-4 py-3 opacity-80">{"₹7,990"}</td><td className="px-4 py-3 opacity-80">{"₹14,990"}</td><td className="px-4 py-3 opacity-80">{"₹27,990"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"AC services a year"}</th><td className="px-4 py-3 opacity-80">{"2"}</td><td className="px-4 py-3 opacity-80">{"4"}</td><td className="px-4 py-3 opacity-80">{"4"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Plumbing & electrical callouts"}</th><td className="px-4 py-3 opacity-80">{"Included"}</td><td className="px-4 py-3 opacity-80">{"Included"}</td><td className="px-4 py-3 opacity-80">{"Included"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Pest control"}</th><td className="px-4 py-3 opacity-80">{"Twice a year"}</td><td className="px-4 py-3 opacity-80">{"Twice a year"}</td><td className="px-4 py-3 opacity-80">{"Twice a year"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Deep clean"}</th><td className="px-4 py-3 opacity-80">{"—"}</td><td className="px-4 py-3 opacity-80">{"Every quarter"}</td><td className="px-4 py-3 opacity-80">{"Every quarter"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"RO & chimney service"}</th><td className="px-4 py-3 opacity-80">{"—"}</td><td className="px-4 py-3 opacity-80">{"Included"}</td><td className="px-4 py-3 opacity-80">{"Included"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Garden visit & water-tank cleaning"}</th><td className="px-4 py-3 opacity-80">{"—"}</td><td className="px-4 py-3 opacity-80">{"—"}</td><td className="px-4 py-3 opacity-80">{"Included"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Response time"}</th><td className="px-4 py-3 opacity-80">{"48 hours"}</td><td className="px-4 py-3 opacity-80">{"24 hours"}</td><td className="px-4 py-3 opacity-80">{"Same day"}</td></tr></tbody></table></div><p className="mt-4 text-sm opacity-70">{"Consumables like gas top-ups and pest chemicals are included. Replacement parts are billed at cost."}</p></div></L.Section>
      <L.Section id="covered" tone="white"><L.Split photo={p.gallery[0]}><L.H2>{"What's covered"}</L.H2><div className="mt-6"><L.Ticks items={["AC servicing on a schedule", "Plumbing and electrical callouts", "Pest control twice a year", "Quarterly deep cleans on Complete and Villa", "Carpentry fixes and small repairs"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"What members say"}</L.H2><div className="mt-10"><L.Reviews items={[["Our geyser, AC and washing machine are all covered. One app, no more searching for a repairman.", "Ananya, Complete member"], ["They noticed a loose earthing wire during the home check. That alone was worth the year.", "Vivek, Villa member"], ["The AC reminders mean we service before summer instead of after it breaks.", "Rohit, Essentials member"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Is there a lock-in?", "Monthly plans have no lock-in. Yearly plans can be cancelled with a pro-rata refund after 3 months."], ["Which cities?", "Bengaluru, Pune and Hyderabad."], ["What if something breaks between visits?", "Raise a request in the app. Callouts are included on every plan, with response times by plan."], ["Are parts and materials included?", "Consumables like gas top-ups and pest chemicals are included. Replacement parts are billed at cost, with the invoice shown."]]} /></div></L.Section>
      <L.Contact title={"Start with a free home check"} sub={"A technician inspects your AC, plumbing and wiring, then recommends the right plan. No obligation."} fields={[...nameFields, {"name": "plan", "label": "Plan", "type": "select", "half": true, "options": ["Essentials", "Complete", "Villa", "Free home check", "Not sure yet"]}, {"name": "city", "label": "City", "type": "select", "half": true, "options": ["Bengaluru", "Pune", "Hyderabad"]}]} submit={"Book free home check"} success={"You're on the list. We'll call within a day to schedule your free home check."} />
    </L.Root>
  );
}
