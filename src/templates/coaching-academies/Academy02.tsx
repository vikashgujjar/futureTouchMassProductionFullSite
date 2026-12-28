import { Briefcase, GitBranch, Rocket, Users } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { Terminal } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
/* CodeCraft Bootcamp — "Terminal Dev": near-black, phosphor green, syntax colours, a working shell. JetBrains Mono + Space Grotesk. */

const p = getPhotos("academy-02");
const links = [
  { label: "./curriculum", href: "#curriculum" },
  { label: "./outcomes", href: "#outcomes" },
  { label: "./mentors", href: "#mentors" },
  { label: "./apply", href: "#apply" },
];

const weeks = [
  ["01", "Web foundations", ["HTML", "CSS", "JavaScript", "Git"], "#7dd3fc"],
  ["05", "Frontend", ["TypeScript", "React", "Next.js", "Testing"], "#c4b5fd"],
  ["09", "Backend", ["Node", "Postgres", "REST", "Auth"], "#fde68a"],
  ["13", "Ship it", ["Capstone", "Deploy", "System design", "Interviews"], "#39ff88"],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#39ff88]/15 bg-[#0b0f0c]/90 font-jetbrains backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="text-lg text-[#e6f4ea]"><span className="text-[#39ff88]">&gt;</span> codecraft<span className="animate-pulse text-[#39ff88]">_</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-[#e6f4ea]/65 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#39ff88]">{l.label}</a>)}
          <a href="#apply" className="rounded border border-[#39ff88] bg-[#39ff88] px-4 py-2 font-bold text-[#0b0f0c] hover:bg-transparent hover:text-[#39ff88]">apply --now</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#39ff88]" panelClassName="bg-[#0b0f0c] text-[#39ff88]" linkClassName="font-jetbrains text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  const level = (w: number, d: number) => Math.min(4, Math.max(0, Math.round(w / 4.2 + (((w * 7 + d * 13) % 5) - 2) * 0.7 - (d > 4 ? 0.9 : 0))));
  const tone = ["bg-[#18211b]", "bg-[#0f4a2a]", "bg-[#167a41]", "bg-[#25bd63]", "bg-[#39ff88]"];
  return (
    <section id="top" className="relative overflow-hidden bg-[#0b0f0c] pt-10 text-[#e6f4ea] md:pt-14">
      <h1 className="px-5 font-space-grotesk text-[clamp(3rem,10.6vw,12.5rem)] leading-[0.84] font-bold tracking-[-0.065em] md:px-10">From zero to <span className="text-[#39ff88]">hired</span> in 16 weeks.</h1>
      {/* sixteen weeks of commits, getting greener */}
      <div className="mt-10 px-5 md:mt-14 md:px-10" role="img" aria-label="A commit graph for the sixteen weeks of the course, growing denser every week">
        <div className="grid grid-flow-col grid-cols-[repeat(16,1fr)] grid-rows-[repeat(7,1fr)] gap-1 md:gap-1.5">
          {Array.from({ length: 112 }, (_, i) => {
            const w = Math.floor(i / 7);
            return <span key={i} className={`h-4 animate-[bubble-in_.4s_ease-out_both] rounded-[3px] md:h-8 md:rounded-md ${i === 111 ? "bg-white shadow-[0_0_30px_#39ff88]" : tone[level(w, i % 7)]}`} style={{ animationDelay: `${0.2 + w * 0.11 + (i % 7) * 0.02}s` }} />;
          })}
        </div>
        <div className="mt-3 flex justify-between font-jetbrains text-sm text-[#a9c4b2] md:text-base"><span>week 01: hello, world</span><span className="text-white">week 16: offer signed</span></div>
      </div>
      <div className="mt-14 grid gap-10 px-5 pb-20 md:px-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <p className="max-w-xl font-space-grotesk text-xl leading-snug md:text-2xl">A full-stack JavaScript bootcamp in Bengaluru and online. Pair programming every day, a real client project, and pay nothing until you&apos;re earning.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-jetbrains text-base">
            <a href="#apply" className="rounded bg-[#39ff88] px-6 py-4 font-bold text-[#0b0f0c] hover:shadow-[0_0_30px_#39ff8888]">$ apply --cohort 28</a>
            <a href="#curriculum" className="rounded border-2 border-[#e6f4ea]/50 px-6 py-4 hover:border-[#39ff88]">cat syllabus.md</a>
          </div>
          <p className="mt-6 font-jetbrains text-base text-[#39ff88]">{"// cohort 28 starts 6 July, 40 seats"}</p>
        </div>
        <Terminal />
      </div>
    </section>
  );
}

function Curriculum() {
  return (
    <section id="curriculum" className="overflow-clip bg-[#0f1511] py-20 text-[#e6f4ea] md:py-28">
      <h2 className="px-5 font-space-grotesk text-[clamp(3rem,9vw,10rem)] leading-[0.85] font-bold tracking-[-0.06em] md:px-10">Four branches, one main</h2>
      {/* every module is a branch that merges back */}
      <svg viewBox="0 0 1440 170" preserveAspectRatio="none" className="mt-14 hidden h-40 w-full md:block" aria-hidden>
        <path d="M0 40H1440" stroke="#e6f4ea" strokeWidth="5" />
        {weeks.map(([wk, , , col], i) => <g key={wk}><path pathLength={1} className="fx-draw" d={`M${40 + i * 350} 40C${90 + i * 350} 40 ${60 + i * 350} 130 ${120 + i * 350} 130H${270 + i * 350}C${340 + i * 350} 130 ${310 + i * 350} 40 ${370 + i * 350} 40`} fill="none" stroke={col} strokeWidth="5" />{[130, 175, 220, 262].map((x) => <circle key={x} cx={x + i * 350} cy="130" r="10" fill="#0f1511" stroke={col} strokeWidth="5" />)}<circle cx={40 + i * 350} cy="40" r="12" fill="#e6f4ea" /></g>)}
      </svg>
      <div className="grid gap-10 px-5 max-md:mt-10 md:grid-cols-4 md:gap-4 md:px-[2.8vw]">
        {weeks.map(([wk, t, tags, col], i) => (
          <Reveal key={wk} as="article" delay={i * 0.1} className="font-jetbrains max-md:border-l-4 max-md:pl-5 md:pl-[4.5vw]">
            <p className="text-base" style={{ color: col }}>weeks {wk}–{String(Number(wk) + 3).padStart(2, "0")}</p>
            <h3 className="mt-2 font-space-grotesk text-4xl leading-none font-bold tracking-[-0.04em] md:text-5xl">{t}</h3>
            <ul className="mt-5 space-y-1.5 text-lg">{tags.map((tg) => <li key={tg}><span style={{ color: col }}>+</span> {tg}</li>)}</ul>
          </Reveal>
        ))}
      </div>
      <div className="mt-16 grid md:grid-cols-[1.6fr_1fr_1fr]">
        {[p.gallery[3], p.gallery[4], p.gallery[0]].map((ph, i) => <div key={i} className="relative h-64 overflow-hidden md:h-96"><Photo photo={ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>)}
      </div>
    </section>
  );
}

function Outcomes() {
  const f = [[GitBranch, "Pair programming daily"], [Rocket, "Ship to real users"], [Users, "1 mentor : 8 students"], [Briefcase, "Hiring partners: 140+"]] as const;
  return (
    <section id="outcomes" className="bg-[#39ff88] px-5 py-20 font-jetbrains text-[#0b0f0c] md:px-10 md:py-28">
      <h2 className="font-space-grotesk text-4xl font-bold tracking-[-0.04em] md:text-6xl">$ npm test outcomes</h2>
      {/* a test run where everything passes */}
      <ul className="mt-10 border-t-4 border-[#0b0f0c]">
        {[[89, "%", "placed in 180 days"], [9.2, " LPA", "median starting CTC"], [1180, "+", "graduates"], [27, "", "cohorts completed"]].map(([n, s, l]) => (
          <li key={l as string} className="grid grid-cols-[auto_1fr] items-end gap-x-6 border-b-4 border-[#0b0f0c] py-4 md:grid-cols-[8rem_1.4fr_1fr]">
            <span className="self-center rounded bg-[#0b0f0c] px-3 py-1 text-center text-base font-bold text-[#39ff88] md:text-lg">PASS</span>
            <CountUp to={n as number} suffix={s as string} className="font-space-grotesk text-[clamp(3.4rem,10vw,11rem)] leading-[0.82] font-bold tracking-[-0.07em]" />
            <span className="text-xl leading-tight max-md:col-span-2 max-md:mt-3 md:pb-3 md:text-2xl">{l as string}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-8 grid gap-x-8 gap-y-3 text-lg font-bold sm:grid-cols-2 lg:grid-cols-4">{f.map(([Icon, t]) => <li key={t} className="flex items-center gap-3"><Icon className="size-6" aria-hidden />{t}</li>)}</ul>
    </section>
  );
}

function Mentors() {
  const m = [[p.team[0], "Rahul Menon", "12 yrs · frontend lead"], [p.team[1], "Arjun Das", "9 yrs · payments backend"], [p.team[2], "Vivek Iyer", "10 yrs · platform & DevOps"]] as const;
  return (
    <section id="mentors" className="bg-[#0f1511] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-space-grotesk text-4xl font-bold text-[#e6f4ea] md:text-6xl"><span className="font-jetbrains text-[#39ff88]">03.</span> Mentors</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {m.map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.08} className="group overflow-hidden rounded-lg border border-[#e6f4ea]/10 bg-[#0b0f0c]">
              <div className="relative aspect-[4/3] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 32vw, 100vw" className="object-cover grayscale transition group-hover:grayscale-0" frameClassName="absolute inset-0" /></div>
              <div className="p-5 font-jetbrains">
                <p className="text-[#e6f4ea]">{n}</p>
                <p className="text-xs text-[#39ff88]">{"// "}{r}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Apply() {
  return (
    <section id="apply" className="bg-[#0b0f0c] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-space-grotesk text-4xl font-bold text-[#e6f4ea] md:text-6xl"><span className="font-jetbrains text-[#39ff88]">04.</span> Apply</h2>
          <p className="mt-4 font-space-grotesk text-[#e6f4ea]/65">A 20-minute logic test, then a friendly chat. No coding experience needed — just curiosity and 40 hours a week.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-lg"><Photo photo={p.cta} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-lg border border-[#39ff88]/25 bg-[#0f1511] p-6 font-jetbrains md:p-8"
          fields={[
            { name: "name", label: "name", type: "text", required: true, half: true },
            { name: "email", label: "email", type: "email", required: true, half: true },
            { name: "phone", label: "phone", type: "tel", required: true, half: true },
            { name: "track", label: "track", type: "select", options: ["Full-time (16 wk)", "Part-time (32 wk)"], required: true, half: true },
            { name: "pay", label: "payment", type: "select", options: ["Upfront", "Income share (ISA)", "EMI"], required: true },
            { name: "why", label: "why_code", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-xs text-[#39ff88]"
          inputClassName="rounded border border-[#e6f4ea]/15 bg-[#0b0f0c] px-3.5 py-2.5 text-[#e6f4ea] focus:border-[#39ff88]"
          buttonClassName="w-full rounded bg-[#39ff88] py-4 font-bold text-[#0b0f0c] hover:shadow-[0_0_30px_#39ff8888]"
          submitLabel="git push application"
          successClassName="text-[#e6f4ea]"
          successTitle="✓ Application received"
          successMessage="Your logic-test link is on its way. Good luck!"
        />
      </div>
    </section>
  );
}

function Stack() {
  const s = [
    ["frontend", "React, TypeScript, Tailwind, accessibility"],
    ["backend", "Node.js, REST and GraphQL APIs, auth"],
    ["data", "PostgreSQL, Redis, schema design"],
    ["devops", "Git, Docker, CI/CD, cloud deploys"],
    ["practice", "Code review, pair programming, system design"],
  ];
  return (
    <section id="stack" className="bg-[#0b0f0c] px-5 py-24 font-jetbrains text-[#e6f4ea] md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-space-grotesk text-4xl font-bold text-[#e6f4ea] md:text-6xl">What you&apos;ll ship with</h2>
        <Reveal className="mt-10 rounded-xl border border-[#39ff88]/25 bg-[#0f1511] p-6 text-sm md:text-base">
          <p className="text-[#e6f4ea]/50">{"// stack.config.ts"}</p>
          <p className="mt-2">
            <span className="text-[#c4b5fd]">export const</span> stack = {"{"}
          </p>
          {s.map(([k, v]) => (
            <p key={k} className="pl-6">
              <span className="text-[#39ff88]">{k}</span>: <span className="text-[#fde68a]">&quot;{v}&quot;</span>,
            </p>
          ))}
          <p>{"};"}</p>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#0f1511] px-5 py-24 font-space-grotesk text-[#e6f4ea] md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-space-grotesk text-4xl font-bold md:text-6xl">
          <span className="font-jetbrains text-[#39ff88]">$</span> man bootcamp
        </h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need to know how to code?", content: "No, but you'll do a free two-week prep course before day one so everyone starts with the basics." },
              { title: "Is it full-time?", content: "The day cohort runs Monday to Friday, 10 to 6, for 16 weeks. The evening cohort runs 24 weeks, part-time." },
              { title: "What if I don't get a job?", content: "Career support continues until you're hired, with mock interviews, portfolio reviews and referrals." },
            ]}
            itemClassName="mb-3 rounded-lg border border-[#39ff88]/20 bg-[#0b0f0c]"
            buttonClassName="px-5 py-4 font-jetbrains text-sm"
            panelClassName="px-5 pb-5 text-[#e6f4ea]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#39ff88]/15 bg-[#0b0f0c] px-5 py-10 font-jetbrains text-xs text-[#e6f4ea]/45 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-[#e6f4ea]"><span className="text-[#39ff88]">&gt;</span> codecraft bootcamp</p>
        <p>HSR Layout, Bengaluru · hello@codecraft.dev</p>
        <p>exit 0 · © 2026</p>
      </div>
    </footer>
  );
}

export default function Academy02() {
  return (
    <div className="bg-[#0b0f0c]">
      <Header />
      <main>
        <Hero />
        <Curriculum />
        <Outcomes />
        <Mentors />
        <Stack />
        <Faq />
        <Apply />
      </main>
      <Footer />
    </div>
  );
}
