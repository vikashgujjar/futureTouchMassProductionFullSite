import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* LinguaPro Institute — a language institute in Delhi. Realistic one-page site: languages, fees per level and CEFR levels, how to start, student feedback, FAQ and an enrolment form. Gloock and Red Hat Display, teal. */

const p = getPhotos("academy-08");
const L = realLanding({
  name: "LinguaPro",
  sub: "Language institute · Hauz Khas, New Delhi & online",
  links: [{ label: "Languages", href: "#languages" }, { label: "Fees & levels", href: "#fees" }, { label: "Getting started", href: "#start" }, { label: "FAQ", href: "#faq" }],
  cta: "Enrol now",
  head: "font-gloock",
  body: "font-red-hat",
  colors: { ac: "#0e7490", acDark: "#0b5d73", ink: "#12202a", bg: "#ffffff", soft: "#ecf5f8", dark: "#12202a", onAc: "#ffffff" },
  radius: "10px",
  button: "10px",
  phone: "+91 11 4170 2255",
  whatsapp: true,
  address: "Hauz Khas, New Delhi 110016",
  hours: [["Classes", "Mon – Sat, 8 am – 9 pm"], ["Conversation club", "Fridays, 7 pm, free"], ["Next batches", "July"]],
  email: "hello@linguapro.in",
  legal: "LinguaPro Institute",
});

export default function Academy08() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"LinguaPro Institute · Hauz Khas, New Delhi & online"} title={"French, German, Spanish, Japanese and Business English."} text={"Batches of 12 with native-speaker teachers, in class or live online. Levels from ₹16,000; July batches open now."} photos={[p.s.study]} actions={<><L.Btn href="#contact">{"Enrol now"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="languages" tone="white">
        <L.H2>{"Languages"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "French", text: "From bonjour to fluent, with our head of French from Lyon.", meta: "A1 – C1", photo: p.gallery[0] }, { title: "German", text: "For study, work and moving to Germany.", meta: "A1 – C1", photo: p.gallery[4] }, { title: "Spanish", text: "Conversational Spanish for travel and work.", meta: "A1 – C1", photo: p.gallery[2] }, { title: "Japanese", text: "Hiragana, katakana, kanji and conversation.", meta: "Beginner to upper-intermediate", photo: p.gallery[1] }, { title: "Business English", text: "Meetings, emails and presentations for professionals.", meta: "B1 – C1", photo: p.s.study }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><L.H2 sub={"Books and an institute certificate for each level are included. Official exam fees are paid separately."}>{"Fees per level"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["French, German or Spanish", "About 70 hours · 3 classes a week for 3 months", "₹16,000 / level"], ["Japanese", "About 80 hours, including script practice", "₹18,000 / level"], ["Business English", "About 60 hours, for working professionals", "₹20,000 / level"], ["One-to-one", "Any language, flexible timing", "₹1,200 / hour"]]} /></div><div className="mt-14"><L.H2>{"Levels"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Level"}</th><th scope="col" className="px-4 py-3 font-semibold">{"You can"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"A1 · Beginner"}</th><td className="px-4 py-3 opacity-80">{"Introduce yourself, order food, ask for directions"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"A2 · Elementary"}</th><td className="px-4 py-3 opacity-80">{"Handle everyday conversations"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"B1 · Intermediate"}</th><td className="px-4 py-3 opacity-80">{"Talk about travel, work and opinions"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"B2 · Upper intermediate"}</th><td className="px-4 py-3 opacity-80">{"Follow meetings and the news"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"C1 · Advanced"}</th><td className="px-4 py-3 opacity-80">{"Use the language fluently at work"}</td></tr></tbody></table></div><p className="mt-4 text-sm opacity-70">{"Levels follow the Common European Framework (CEFR). Not sure of your level? Take a short placement test."}</p></div></div></L.Section>
      <L.Section id="start" tone="white"><L.H2>{"Getting started"}</L.H2><div className="mt-8"><L.Ticks cols items={["Placement test: Six questions online, or a quick chat with a teacher.", "Choose a batch: Morning, evening or weekend, in class or online.", "Reserve your seat: Held for 48 hours while we send the payment link.", "Start speaking: From your very first class."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our students"}</L.H2><div className="mt-10"><L.Reviews items={[["Claire's classes made French feel like a conversation, not a textbook.", "Student, French B1"], ["Switching between online and classroom every week made it easy to keep going.", "Working professional, German A2"], ["The Friday club is where I finally stopped being scared of speaking.", "Student, Spanish A2"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How long does each level take?", "About 60 to 80 hours of classes per level, which is roughly three months at three classes a week."], ["Are classes online or in person?", "Both. Every batch runs in our classroom and live online, so you can switch any week."], ["Will I get a certificate?", "Yes, an institute certificate for each level, and we prepare you for the official international exams if you want one."]]} /></div></L.Section>
      <L.Contact title={"Enrol for the July batch"} sub={"Seats are capped at 12 per batch. We'll hold your seat for 48 hours and send the payment link by email."} fields={[...nameFields, {"name": "language", "label": "Language", "type": "select", "half": true, "options": ["French", "German", "Spanish", "Japanese", "Business English"]}, {"name": "level", "label": "Level", "type": "select", "half": true, "options": ["A1 · Beginner", "A2 · Elementary", "B1 · Intermediate", "B2 · Upper intermediate", "C1 · Advanced", "Not sure"]}]} submit={"Reserve my seat"} success={"Merci! Your seat is held for 48 hours. We'll send the payment link by email."} />
    </L.Root>
  );
}
