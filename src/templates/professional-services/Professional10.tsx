import { ArrowRight, Clock, Heart, MapPin, Search, Sprout, UsersRound } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Insight HR Partners — "People First": warm white, coral, rounded shapes, human photography. Urbanist + Newsreader. */

const p = getPhotos("professional-10");
const links = [
  { label: "For employers", href: "#employers" },
  { label: "Open roles", href: "#roles" },
  { label: "Our approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

const roles = [
  ["Head of Finance", "Series B fintech", "Bengaluru", "Full-time", "₹55–70 L"],
  ["Plant HR Manager", "Auto-components MNC", "Chennai", "Full-time", "₹22–28 L"],
  ["Senior Product Designer", "Consumer health app", "Remote (India)", "Full-time", "₹30–40 L"],
  ["Regional Sales Lead", "Specialty chemicals", "Ahmedabad", "Full-time", "₹25–32 L"],
  ["People Partner", "D2C beauty brand", "Mumbai", "Full-time", "₹18–24 L"],
];

function Header() {
  return (
    <header className="bg-[#fff8f5] font-urbanist">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-bold text-[#2a1f2d]">
          <span className="grid size-10 place-items-center rounded-full bg-[#ff5a4e] text-white"><Heart className="size-5" aria-hidden /></span>
          insight<span className="font-light">hr</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-[15px] font-medium text-[#2a1f2d]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff5a4e]">{l.label}</a>)}
          <a href="#contact" className="rounded-full bg-[#2a1f2d] px-5 py-2.5 text-white hover:bg-[#ff5a4e]">Hire with us</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#2a1f2d]" panelClassName="rounded-t-[2rem] bg-[#fff8f5] text-[#2a1f2d]" linkClassName="text-3xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#fff8f5] pt-10 text-[#2a1f2d] md:pt-14">
      <h1 className="px-5 text-center font-urbanist text-[clamp(3.3rem,10.6vw,12rem)] leading-[0.84] font-bold tracking-[-0.06em]">The right people change <span className="font-newsreader font-normal tracking-[-0.05em] text-[#d8392d] italic">everything.</span></h1>
      <div className="relative mt-24 md:mt-20">
        {/* one of them is about to stand up */}
        <Crowd />
        <div className="absolute top-0 left-1/2 flex -translate-x-1/2 -translate-y-[72%] animate-[stamp_.5s_ease-out_1.4s_both] items-center gap-3 rounded-full bg-[#2a1f2d] py-2 pr-6 pl-2 font-urbanist whitespace-nowrap text-white md:top-[4%] md:-translate-x-[2%]"><span className="relative size-12 overflow-hidden rounded-full"><Photo photo={p.team[2]} sizes="48px" className="object-cover" frameClassName="absolute inset-0" /></span><span className="text-base leading-tight"><span className="block text-lg font-bold">Offer accepted 🎉</span>VP Operations · 34 days</span></div>
      </div>
      <div className="relative grid bg-[#2a1f2d] text-white md:grid-cols-2">
        <div className="px-5 py-14 font-urbanist md:px-10 md:py-20">
          <p className="max-w-xl text-2xl leading-snug font-medium md:text-3xl">We find leaders and specialists for growing Indian companies, and help you build the culture that keeps them.</p>
          <div className="mt-9 flex flex-wrap gap-3 text-xl font-bold">
            <a href="#contact" className="rounded-full bg-[#ff5a4e] px-8 py-5 text-[#2a1f2d] hover:bg-white">I&apos;m hiring</a>
            <a href="#roles" className="rounded-full border-2 border-white px-8 py-5 hover:bg-white hover:text-[#2a1f2d]">I&apos;m looking for a role</a>
          </div>
        </div>
        <div className="relative min-h-80 overflow-hidden md:rounded-tl-[8rem]"><Photo photo={p.gallery[1]} priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
      </div>
    </section>
  );
}

function Employers() {
  const s = [
    [Search, "Leadership hiring", "CXO, VP and director searches with a 90-day replacement guarantee.", p.cta],
    [UsersRound, "Volume & specialist hiring", "Engineering, sales and plant roles at scale, with assessment centres.", p.s.consulting],
    [Sprout, "HR advisory", "Policies, performance systems, compensation benchmarking and POSH.", p.gallery[3]],
  ] as const;
  return (
    <section id="employers" className="bg-white px-5 py-20 text-[#2a1f2d] md:px-10 md:py-28">
      <Reveal className="grid items-end gap-4 md:grid-cols-[1.6fr_1fr]">
        <h2 className="font-urbanist text-[clamp(3.6rem,10vw,11rem)] leading-[0.82] font-bold tracking-[-0.06em]">For employers</h2>
        <p className="font-newsreader text-2xl leading-tight italic md:text-3xl">Fewer CVs. Better conversations. People who stay.</p>
      </Reveal>
      <div className="mt-14 space-y-4">
        {s.map(([Icon, t, d, ph], i) => (
          <Reveal as="article" key={t} variant={i % 2 ? "right" : "left"} className={`group grid overflow-hidden rounded-[2rem] bg-[#ffe6e1] font-urbanist md:rounded-[12rem] md:grid-cols-[1fr_2fr] ${i % 2 ? "md:ml-[9%] md:grid-cols-[2fr_1fr]" : "md:mr-[9%]"}`}>
            <div className={`relative min-h-56 overflow-hidden md:min-h-72 md:rounded-full ${i % 2 ? "md:order-2" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 32vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" frameClassName="absolute inset-0" /></div>
            <div className={`self-center p-6 md:py-8 ${i % 2 ? "md:pr-10 md:pl-24" : "md:pr-24 md:pl-10"}`}>
              <Icon className="size-8 text-[#c5281d]" aria-hidden />
              <h3 className="mt-3 text-4xl leading-[0.92] font-bold tracking-[-0.045em] md:text-6xl">{t}</h3>
              <p className="mt-3 max-w-lg text-lg md:text-xl">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Roles() {
  return (
    <section id="roles" className="overflow-hidden bg-[#ff5a4e] py-20 text-[#2a1f2d] md:py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-4 px-5 md:px-10">
        <h2 className="font-urbanist text-[clamp(3.6rem,10vw,11rem)] leading-[0.82] font-bold tracking-[-0.06em]">Open roles</h2>
        <p className="font-newsreader text-2xl italic">Updated every Monday</p>
      </Reveal>
      {/* badges printed, waiting for a name */}
      <div className="mt-12 h-4 bg-[#2a1f2d]" aria-hidden />
      <ul className="grid gap-x-4 gap-y-10 px-5 sm:grid-cols-2 md:px-10 lg:grid-cols-5">
        {roles.map(([t, co, loc, type, sal], i) => (
          <li key={t} className="fx-sway" style={vars({ "--fx-deg": `${1.4 + (i % 3) * 0.5}deg`, "--fx-t": `${3.6 + i * 0.4}s`, "--fx-o": "50% 0%" })}>
            <span className={`mx-auto block w-7 bg-[repeating-linear-gradient(#2a1f2d_0_10px,#4a3a4e_10px_20px)] ${["h-24", "h-24 lg:h-40", "h-24 lg:h-28", "h-24 lg:h-44", "h-24 lg:h-32"][i]}`} aria-hidden />
            <a href="#contact" className="group relative flex min-h-[21rem] flex-col rounded-2xl bg-white p-5 pt-12 font-urbanist shadow-[0_24px_40px_-20px_#2a1f2d] hover:bg-[#2a1f2d] hover:text-white">
              <span className="absolute top-4 left-1/2 h-3 w-14 -translate-x-1/2 rounded-full bg-[#ff5a4e] ring-2 ring-[#2a1f2d]" aria-hidden />
              <span className="font-newsreader text-lg italic">Hello, I could be your</span>
              <h3 className="mt-1 text-3xl leading-[0.95] font-bold tracking-[-0.04em]">{t}</h3>
              <span className="mt-3 text-base">{co}</span>
              <span className="mt-auto flex items-center gap-1.5 pt-5 text-base"><MapPin className="size-4" aria-hidden />{loc}</span>
              <span className="mt-1 flex items-center gap-1.5 text-base"><Clock className="size-4" aria-hidden />{type}</span>
              <span className="mt-4 flex items-center justify-between border-t-2 border-dashed border-current pt-4 text-2xl font-bold tracking-[-0.03em]">{sal}<ArrowRight className="size-6 transition group-hover:translate-x-1" aria-hidden /></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="bg-[#fff8f5] px-5 py-20 font-urbanist text-[#2a1f2d] md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[96rem] gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div>
          <Reveal><h2 className="text-[clamp(3.4rem,8vw,8.6rem)] leading-[0.84] font-bold tracking-[-0.06em]">People first, always.</h2></Reveal>
          {/* a hundred placements, one year later */}
          <div className="mt-12 grid grid-cols-[repeat(20,1fr)] gap-1 md:gap-1.5" role="img" aria-label="92 of 100 people placed are still in the role after one year">
            {Array.from({ length: 100 }, (_, i) => <svg key={i} viewBox="0 0 20 26" className="w-full"><g fill={i < 92 ? "#ff5a4e" : "none"} stroke={i < 92 ? "#ff5a4e" : "#2a1f2d"} strokeWidth="1.4"><circle cx="10" cy="6" r="4.6" /><path d="M2 25V19C2 14 5 12.4 10 12.4S18 14 18 19V25Z" /></g></svg>)}
          </div>
          <p className="mt-5 text-2xl leading-tight font-bold tracking-[-0.02em] md:text-4xl"><CountUp to={92} suffix="%" /> are still in the role after a year.</p>
          <div className="mt-8 grid grid-cols-3 gap-4 border-t-2 border-[#2a1f2d] pt-5">
            {[[1450, "+", "placements"], [28, "", "days on average to a shortlist"], [4.8, "/5", "candidate rating"]].map(([n, s, l]) => (
              <div key={l as string}><CountUp to={n as number} suffix={s as string} className="text-3xl font-bold tracking-[-0.04em] text-[#c5281d] md:text-5xl" /><p className="mt-1 text-base leading-tight">{l as string}</p></div>
            ))}
          </div>
        </div>
        <Reveal delay={0.1} className="rounded-[2.5rem] rounded-bl-none bg-[#2a1f2d] p-7 text-white md:p-12">
          <p className="font-newsreader text-3xl leading-[1.08] tracking-[-0.02em] italic md:text-5xl">“They spent more time understanding our team than any firm we&apos;d worked with. Both leaders they placed are still with us three years on.”</p>
          <div className="mt-9 flex items-center gap-4"><span className="relative size-16 overflow-hidden rounded-full"><Photo photo={p.team[0]} sizes="64px" className="object-cover" frameClassName="absolute inset-0" /></span><p className="text-lg leading-tight"><span className="block font-bold">Kavya Menon</span>CHRO, healthcare group</p></div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[#ff5a4e] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-urbanist text-5xl font-bold text-white">Let&apos;s talk people.</h2>
          <p className="mt-4 font-newsreader text-xl text-white/90 italic">Employers and candidates — we read every message.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[2rem]"><Photo photo={p.gallery[0]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-urbanist md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "who", label: "I am", type: "select", options: ["An employer hiring", "A candidate", "Looking for HR advisory"], required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", half: true },
            { name: "role", label: "Role or requirement", type: "text" },
            { name: "msg", label: "Message", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#2a1f2d]"
          inputClassName="rounded-2xl border-2 border-[#2a1f2d]/10 bg-[#fff8f5] px-4 py-3 text-[#2a1f2d] focus:border-[#ff5a4e]"
          buttonClassName="w-full rounded-full bg-[#2a1f2d] py-4 font-semibold text-white hover:bg-[#ff5a4e]"
          submitLabel="Send message"
          successClassName="text-[#2a1f2d]"
          successTitle="Thank you 💛"
          successMessage="A consultant will get back to you within one working day."
        />
      </div>
    </section>
  );
}

function Candidates() {
  const s = [
    ["Share your story", "Send your CV or just a LinkedIn link. No cover letters needed."],
    ["A real conversation", "A 30-minute call about what you want next, not just your last title."],
    ["Only relevant roles", "We put you forward only with your yes, and never without telling you the company."],
    ["Feedback, always", "Win or lose, you hear back within five working days of every interview."],
  ];
  return (
    <section id="candidates" className="bg-white px-5 py-24 font-urbanist md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-urbanist text-5xl font-bold text-[#2a1f2d]">
          For candidates, <span className="font-newsreader font-normal text-[#ff5a4e] italic">with care</span>
        </h2>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2">
          {s.map(([t, d], i) => (
            <StaggerItem key={t} className="flex gap-5 rounded-[2rem] bg-[#fff8f5] p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#ffd9d3] font-newsreader text-xl text-[#ff5a4e] italic">{i + 1}</span>
              <div>
                <h3 className="text-xl font-bold text-[#2a1f2d]">{t}</h3>
                <p className="mt-1 text-[#2a1f2d]/70">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#fff8f5] px-5 py-24 font-urbanist md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-urbanist text-5xl font-bold text-[#2a1f2d]">Good to know</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do candidates pay anything?", content: "Never. Our fees are paid by employers only." },
              { title: "How do you charge employers?", content: "A success fee of 8.33% of the first-year CTC, with a 90-day free replacement guarantee." },
              { title: "How fast can you fill a role?", content: "We share a shortlist within 10 working days for most mid-level roles." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white"
            buttonClassName="px-6 py-5 text-lg font-bold text-[#2a1f2d]"
            panelClassName="px-6 pb-5 text-[#2a1f2d]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Crowd() {
  const rows = [{ y: 150, s: 0.8, n: 19, c: "#ffd9d3" }, { y: 225, s: 1, n: 15, c: "#f3b3ad" }, { y: 330, s: 1.28, n: 12, c: "#2a1f2d" }];
  const body = "M-34 200V52C-34 26 -20 14 0 14S34 26 34 52V200Z";
  return (
    <svg viewBox="0 0 1440 470" preserveAspectRatio="xMidYMax slice" className="h-[22rem] w-full md:h-auto" role="img" aria-label="A crowd of people, with one of them standing up in coral">
      {rows.map((r, k) => (
        <g key={r.y}>
          {Array.from({ length: r.n }, (_, i) => {
            const x = ((i + (k % 2 ? 0.5 : 0)) * 1440) / (r.n - 1);
            const star = k === 1 && i === 7;
            return (
              <g key={i} transform={`translate(${x.toFixed(1)} ${r.y - ((i * 29) % 17)}) scale(${r.s})`}>
                {star ? <g className="animate-[stand-up_1s_cubic-bezier(.34,1.5,.64,1)_.7s_both]"><g transform="translate(0 -72) scale(1.18)" fill="#ff5a4e"><circle cy="-16" r="25" /><path d={body} /><path d="M-11 -14Q0 -2 11 -14" fill="none" stroke="#fff8f5" strokeWidth="4" strokeLinecap="round" /></g></g> : <g fill={r.c}><circle cy="-14" r="23" /><path d={body} /></g>}
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2a1f2d] px-5 py-10 font-urbanist text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-lg font-bold text-white">insight<span className="font-light">hr</span> partners</p>
        <p>Bengaluru · Mumbai · Gurugram · <a href="mailto:talk@insighthr.in" className="hover:text-white">talk@insighthr.in</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Professional10() {
  return (
    <div className="bg-[#fff8f5]">
      <Header />
      <main>
        <Hero />
        <Employers />
        <Roles />
        <Approach />
        <Candidates />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
