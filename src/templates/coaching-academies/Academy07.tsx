import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Champions Sports Academy — a sports academy in Hyderabad. Realistic one-page site: programmes, fees, what every player gets, coaches, parent feedback, FAQ and a free trial form. Teko and DM Sans, blue. */

const p = getPhotos("academy-07");
const L = realLanding({
  name: "Champions",
  sub: "Football · Cricket · Athletics · Hyderabad",
  links: [{ label: "Programmes", href: "#programmes" }, { label: "Fees", href: "#fees" }, { label: "Facilities", href: "#facilities" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a free trial",
  head: "font-teko font-semibold",
  body: "font-dm-sans",
  colors: { ac: "#1d4ed8", acDark: "#1840ad", ink: "#0f1626", bg: "#ffffff", soft: "#eef2fb", dark: "#0f1626", onAc: "#ffffff" },
  radius: "4px",
  button: "4px",
  phone: "+91 40 4020 1188",
  whatsapp: true,
  address: "Gachibowli, Hyderabad 500032",
  hours: [["Weekdays", "6 – 9 am and 4 – 8 pm"], ["Weekends", "6 am – 12 pm"], ["Free trials", "Saturdays, 7 am"]],
  email: "play@championsacademy.in",
  legal: "Champions Sports Academy",
});

export default function Academy07() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Champions Sports Academy · Gachibowli, Hyderabad"} title={"Football, cricket and athletics for ages 3 to 17."} text={"Floodlit pitches, turf wickets and a 400 m track. Fees from ₹3,500 a month, and free trials every Saturday at 7 am."} photos={[p.gallery[4]]} actions={<><L.Btn href="#contact">{"Book a free trial"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the academy"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="programmes" tone="white">
        <L.H2>{"Programmes"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Football", text: "Licensed coaches, league fixtures every month.", meta: "Under-6 to under-17", photo: p.gallery[2] }, { title: "Cricket", text: "Turf wickets, bowling machine and video analysis.", meta: "Under-10 to under-17", photo: p.gallery[4] }, { title: "Athletics", text: "Sprints, middle distance and jumps on a 400 m track.", meta: "Ages 8+", photo: p.gallery[5] }, { title: "Mini Movers", text: "Balance, coordination and team games.", meta: "Ages 3 – 5", photo: p.s.sports }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><L.H2 sub={"Academy jersey, training bib, insurance and league registration included. 10% sibling discount."}>{"Fees"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["2 sessions a week", "Any programme", "₹3,500 / month"], ["3 sessions a week", "Any programme", "₹4,800 / month"], ["Elite squad", "5 sessions a week, by selection", "₹7,500 / month"], ["Summer camp", "4 weeks, April – May", "₹9,000"]]} /></div><div className="mt-14"><L.H2>{"Programmes by age"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Programme"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Ages"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Training"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Football"}</th><td className="px-4 py-3 opacity-80">{"Under-6 to under-17"}</td><td className="px-4 py-3 opacity-80">{"Licensed coaches, league fixtures every month"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Cricket"}</th><td className="px-4 py-3 opacity-80">{"Under-10 to under-17"}</td><td className="px-4 py-3 opacity-80">{"Turf wickets, bowling machine and video analysis"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Athletics"}</th><td className="px-4 py-3 opacity-80">{"8 and up"}</td><td className="px-4 py-3 opacity-80">{"Sprints, middle distance and jumps on a 400 m track"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Mini Movers"}</th><td className="px-4 py-3 opacity-80">{"3 to 5"}</td><td className="px-4 py-3 opacity-80">{"Balance, coordination and team games"}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="facilities" tone="white"><L.Split photo={p.gallery[2]}><L.H2>{"Every player gets"}</L.H2><div className="mt-6"><L.Ticks items={["Fitness testing every term", "Match video analysis", "Physio and injury care on site", "Match time in the inter-academy league", "Covered turf and fitness hall for rainy days"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From parents"}</L.H2><div className="mt-10"><L.Reviews items={[["The video analysis helped my son fix his bowling action in a month.", "Parent of an under-14 cricketer"], ["Training doesn't stop in the monsoon, which matters to us.", "Parent of an under-12 footballer"], ["Mini Movers has made our four-year-old so much more confident.", "Parent of a Mini Movers player"]]} /></div><div className="mt-14"><L.H2>{"Coaches"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Coach Sameer Ali", role: "Head of football · former professional midfielder", photo: p.team[0] }, { name: "Coach Prakash Rao", role: "Head of cricket · former first-class batsman", photo: p.team[1] }, { name: "Coach Daniel Thomas", role: "Youth football · match-day lead", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What age groups do you coach?", "Football from under-6 to under-17, cricket from under-10 to under-17, athletics from age 8, and Mini Movers for ages 3 to 5."], ["Is kit included in the fees?", "The academy jersey and training bib are included. Boots, pads and gloves are the player's own."], ["What happens when it rains?", "Sessions move to our covered turf and fitness hall, so training continues through the monsoon."], ["Do players get selected for tournaments?", "Squads are picked every term from training performance. Every player gets match time in the inter-academy league."]]} /></div></L.Section>
      <L.Contact title={"Book a free trial"} sub={"Trials every Saturday at 7 am at our Gachibowli ground. We'll SMS the reporting time and what to bring."} fields={[...nameFields, {"name": "athlete", "label": "Player's name", "type": "text", "half": true}, {"name": "age", "label": "Age", "type": "text", "half": true}]} submit={"Book my trial"} success={"You're on the team sheet! We'll SMS the reporting time and what to bring."} />
    </L.Root>
  );
}
