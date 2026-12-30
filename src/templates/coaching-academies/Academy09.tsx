import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Grandmaster Chess Club — a chess club in Chennai. Realistic one-page site: programmes, fees by rating and tournaments, how coaching works, coaches, member feedback, FAQ and an assessment form. Newsreader and Sora, brown. */

const p = getPhotos("academy-09");
const L = realLanding({
  name: "Grandmaster",
  sub: "Chess Club · Mylapore, Chennai · Est. 1988",
  links: [{ label: "Programmes", href: "#programmes" }, { label: "Fees", href: "#fees" }, { label: "How it works", href: "#how" }, { label: "FAQ", href: "#faq" }],
  cta: "Book an assessment",
  head: "font-newsreader font-semibold",
  body: "font-sora",
  colors: { ac: "#7c2d12", acDark: "#63240e", ink: "#1c1410", bg: "#f7f3ec", soft: "#ece5d9", dark: "#1c1410", onAc: "#ffffff" },
  radius: "2px",
  button: "2px",
  phone: "+91 44 2498 3310",
  whatsapp: true,
  address: "Luz Church Road, Mylapore, Chennai 600004",
  hours: [["Weekdays", "4 – 9 pm"], ["Saturday", "Rapid arena, 3 – 8 pm"], ["Sunday", "10 am – 6 pm"]],
  email: "play@gmchessclub.in",
  legal: "Grandmaster Chess Club",
  header: "dark",
});

export default function Academy09() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Grandmaster Chess Club · Mylapore, Chennai · Est. 1988"} title={"Chess coaching by rating, from beginners to tournament players."} text={"Four programmes from ₹2,800 a month, a 40-board club hall and a rapid arena every Saturday."} photos={[p.gallery[3]]} actions={<><L.Btn href="#contact">{"Book an assessment"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the club"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="programmes" tone="white">
        <L.H2>{"Programmes"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Pawn", text: "Rules, checkmates and opening principles, from age 5.", meta: "Beginners · ₹2,800 / month", photo: p.gallery[2] }, { title: "Knight", text: "Tactics, endgames and first tournaments.", meta: "800 – 1400 · ₹3,600 / month", photo: p.gallery[5] }, { title: "Rook", text: "Opening repertoire and positional play.", meta: "1400 – 1900 · ₹4,800 / month", photo: p.gallery[4] }, { title: "King", text: "Tournament preparation with a senior coach.", meta: "1900+ · by selection", photo: p.gallery[1] }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><L.H2 sub={"Two classes a week plus free entry to the Saturday rapid arena."}>{"Programmes by rating"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Pawn · beginners, ages 5+", "Rules, checkmates and opening principles", "₹2,800 / month"], ["Knight · rated 800 – 1400", "Tactics, endgames and first tournaments", "₹3,600 / month"], ["Rook · rated 1400 – 1900", "Opening repertoire and positional play", "₹4,800 / month"], ["King · rated 1900+", "Tournament preparation with a senior coach", "By selection"]]} /></div><div className="mt-14"><L.H2>{"Tournaments & events"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"When"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Event"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Details"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Every Saturday"}</th><td className="px-4 py-3 opacity-80">{"Rapid arena"}</td><td className="px-4 py-3 opacity-80">{"Seven rounds, all ratings, internal ladder updated after each one"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Last Sunday of the month"}</th><td className="px-4 py-3 opacity-80">{"Monthly rated tournament"}</td><td className="px-4 py-3 opacity-80">{"Rated, with prizes"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Every quarter"}</th><td className="px-4 py-3 opacity-80">{"Simul vs the head coach"}</td><td className="px-4 py-3 opacity-80">{"One coach, 25 boards"}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="how" tone="white"><L.Split photo={p.gallery[3]}><L.H2>{"How coaching works"}</L.H2><div className="mt-6"><L.Ticks items={["Start with a free 30-minute assessment game", "A written assessment and recommended programme", "Two classes a week in groups by rating", "Game reviews with a coach", "Move up a programme when your rating does"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our members"}</L.H2><div className="mt-10"><L.Reviews items={[["My son went from learning the moves to his first rated tournament in a year.", "Parent of a Knight student"], ["The Saturday rapid arena is the best practice I've found in Chennai.", "Adult member"], ["Every game review taught me something new about my openings.", "Rook programme student"]]} /></div><div className="mt-14"><L.H2>{"Coaches"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Revathi Sundar", role: "Head coach", photo: p.team[0] }, { name: "Karthik Raman", role: "Openings & tournament preparation", photo: p.team[1] }, { name: "Suresh Babu", role: "Junior programmes", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How do I know which programme to join?", "Book a free assessment game. A coach will recommend the right programme in writing."], ["Do I have to play tournaments?", "No, but the Saturday rapid arena is free for all students and great practice."], ["Are tournament fees included?", "The Saturday rapid arena is included. Monthly rated tournament entry is separate."]]} /></div></L.Section>
      <L.Contact title={"Book a free assessment game"} sub={"A 30-minute game with a coach, followed by a written assessment and a recommended programme."} fields={[...nameFields, {"name": "player", "label": "Player's name", "type": "text", "half": true}, {"name": "rating", "label": "Rating", "type": "select", "half": true, "options": ["New to chess", "Unrated, know the rules", "800 – 1400", "1400 – 1900", "1900+"]}]} submit={"Book my game"} success={"Game on. A coach will call to schedule your assessment."} />
    </L.Root>
  );
}
