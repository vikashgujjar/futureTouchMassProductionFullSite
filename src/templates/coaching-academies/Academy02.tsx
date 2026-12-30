import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* CodeCraft Bootcamp — a coding bootcamp in Bengaluru. Realistic one-page site: programmes, the curriculum week by week, how you learn, mentors, graduate feedback, FAQ and an application form. JetBrains Mono and DM Sans, violet. */

const p = getPhotos("academy-02");
const L = realLanding({
  name: "CodeCraft",
  sub: "Full-stack JavaScript bootcamp · Bengaluru & online",
  links: [{ label: "Programmes", href: "#programmes" }, { label: "Curriculum", href: "#curriculum" }, { label: "How you learn", href: "#learn" }, { label: "FAQ", href: "#faq" }],
  cta: "Apply now",
  head: "font-jetbrains font-bold",
  body: "font-dm-sans",
  colors: { ac: "#6d28d9", acDark: "#5b21b6", ink: "#14111c", bg: "#ffffff", soft: "#f3f0fa", dark: "#14111c", onAc: "#ffffff" },
  radius: "8px",
  button: "8px",
  phone: "+91 80 4936 1180",
  address: "27th Main, HSR Layout, Bengaluru 560102",
  hours: [["Day cohort", "Mon – Fri, 10 am – 6 pm"], ["Evening cohort", "Mon – Fri, 7 – 10 pm"], ["Admissions", "Replies within 1 working day"]],
  email: "hello@codecraft.dev",
  legal: "CodeCraft Bootcamp",
});

export default function Academy02() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"CodeCraft Bootcamp · HSR Layout, Bengaluru & online"} title={"A 16-week full-stack JavaScript bootcamp."} text={"Pair programming every day, a real client project and career support until you're hired. Cohort 28 starts 6 July."} photos={[p.gallery[4]]} actions={<><L.Btn href="#contact">{"Apply now"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="programmes" tone="white">
        <L.H2>{"Programmes"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Full-time day cohort", text: "Monday to Friday, 10 to 6, in Bengaluru or live online.", meta: "16 weeks", photo: p.gallery[2] }, { title: "Part-time evening cohort", text: "Weekday evenings for 24 weeks, for people who are working.", meta: "24 weeks", photo: p.gallery[4] }, { title: "Free prep course", text: "Two weeks of basics before day one.", meta: "Free · 2 weeks", photo: p.s.coding }]} /></div>
      </L.Section>
      <L.Section id="curriculum" tone="soft"><L.H2>{"Curriculum"}</L.H2><div className="mt-8"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Weeks"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Module"}</th><th scope="col" className="px-4 py-3 font-semibold">{"What you learn"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"1 – 4"}</th><td className="px-4 py-3 opacity-80">{"Web foundations"}</td><td className="px-4 py-3 opacity-80">{"HTML, CSS, JavaScript and Git"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"5 – 8"}</th><td className="px-4 py-3 opacity-80">{"Frontend"}</td><td className="px-4 py-3 opacity-80">{"React, TypeScript, Tailwind and accessibility"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"9 – 12"}</th><td className="px-4 py-3 opacity-80">{"Backend"}</td><td className="px-4 py-3 opacity-80">{"Node.js, REST APIs, auth and PostgreSQL"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"13 – 16"}</th><td className="px-4 py-3 opacity-80">{"Ship it"}</td><td className="px-4 py-3 opacity-80">{"Client project, deployment, system design and interviews"}</td></tr></tbody></table></div></div></L.Section>
      <L.Section id="learn" tone="white"><L.Split photo={p.s.coding}><L.H2>{"How you learn"}</L.H2><div className="mt-6"><L.Ticks items={["Pair programming every day", "Code review on everything you write", "A real client project in the last four weeks", "One mentor for every eight students", "Mock interviews, portfolio reviews and referrals until you're hired"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our graduates"}</L.H2><div className="mt-10"><L.Reviews items={[["I'd never written code before the prep course. Pair programming every day made it stick.", "Graduate, cohort 24"], ["The client project was the first thing every interviewer asked about.", "Graduate, now a frontend developer"], ["The evening cohort let me keep my job while I learned.", "Graduate, part-time cohort"]]} /></div><div className="mt-14"><L.H2>{"Mentors"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Rahul Menon", role: "Lead mentor · frontend, 12 years", photo: p.team[0] }, { name: "Arjun Das", role: "Mentor · backend, 9 years", photo: p.team[1] }, { name: "Vivek Iyer", role: "Mentor · platform & DevOps, 10 years", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Do I need to know how to code?", "No. You'll do a free two-week prep course before day one so everyone starts with the basics."], ["Is it full-time?", "The day cohort runs Monday to Friday, 10 to 6, for 16 weeks. The evening cohort runs part-time for 24 weeks."], ["What if I don't get a job?", "Career support continues until you're hired, with mock interviews, portfolio reviews and referrals."], ["How do I pay?", "Upfront, in instalments or through an income share agreement. We share the full fee and terms after your logic test."]]} /></div></L.Section>
      <L.Contact title={"Apply for cohort 28"} sub={"A 20-minute logic test, then a friendly chat. No coding experience needed, just curiosity and the time to commit."} fields={[...nameFields, {"name": "programme", "label": "Programme", "type": "select", "half": true, "options": ["Full-time day cohort", "Part-time evening cohort", "Free prep course"]}, {"name": "experience", "label": "Coding experience", "type": "select", "half": true, "options": ["None", "Some self-taught", "Some professional"]}]} submit={"Send application"} success={"Application received. Your logic-test link is on its way."} />
    </L.Root>
  );
}
