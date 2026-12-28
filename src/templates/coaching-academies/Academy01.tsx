import { Award, BookOpenCheck, Clock3, Trophy, Users } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Apex IIT-JEE Academy — "Results Focused": royal blue, bright yellow, rank ticker, topper cards, batch tables. Archivo + Inter Tight. */

const p = getPhotos("academy-01");

const dots: Record<string, string[]> = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["111", "010", "010", "010", "010", "010", "111"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  " ": ["0", "0", "0", "0", "0", "0", "0"],
  4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  7: ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
};
const links = [
  { label: "Results", href: "#results" },
  { label: "Courses", href: "#courses" },
  { label: "Batches", href: "#batches" },
  { label: "Scholarship test", href: "#asat" },
];

const toppers = [
  ["Aarav S.", "AIR 47", "JEE Advanced 2025", "2-yr classroom"],
  ["Meghna R.", "AIR 112", "JEE Advanced 2025", "1-yr dropper"],
  ["Kunal P.", "99.98 %ile", "JEE Main 2025", "2-yr classroom"],
  ["Ishita V.", "AIR 236", "JEE Advanced 2025", "Foundation → 2-yr"],
];
const batches = {
  "Class 11 (2-yr)": [["Morning A", "Mon–Sat 7:00–10:30", "Kota Campus", "Filling fast"], ["Evening B", "Mon–Sat 16:00–19:30", "Jaipur Campus", "Open"], ["Weekend", "Sat–Sun 9:00–17:00", "Live online", "Open"]],
  "Class 12 (1-yr)": [["Morning A", "Mon–Sat 7:00–10:30", "Kota Campus", "Waitlist"], ["Evening C", "Mon–Sat 16:00–19:30", "Kota Campus", "Open"]],
  Dropper: [["Target 2027", "Mon–Sat 9:00–15:00", "Kota Campus", "Filling fast"], ["Target 2027 Online", "Mon–Sat 9:00–15:00", "Live online", "Open"]],
};

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#0b2a6f] font-inter-tight">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-archivo text-xl font-black text-white">
          <span className="grid size-10 place-items-center bg-[#ffc300] text-[#0b2a6f]">A</span> APEX <span className="font-medium text-[#ffc300]">IIT-JEE</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-white/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ffc300]">{l.label}</a>)}
          <a href="#asat" className="bg-[#ffc300] px-5 py-2.5 font-bold text-[#0b2a6f] hover:bg-white">Register for ASAT</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-white" panelClassName="bg-[#0b2a6f] text-white" linkClassName="font-archivo text-3xl font-black" />
      </div>
      <div className="bg-[#ffc300] py-2">
        <Marquee speed={40}>
          {["AIR 47", "AIR 112", "AIR 236", "AIR 318", "AIR 402", "AIR 455", "AIR 512", "1,240 selections in JEE Advanced 2025"].map((t) => (
            <span key={t} className="mx-5 flex items-center gap-2 font-archivo text-sm font-black text-[#0b2a6f]"><Trophy className="size-4" aria-hidden />{t}</span>
          ))}
        </Marquee>
      </div>
    </header>
  );
}

function Hero() {
  const rows = Array.from({ length: 7 }, (_, r) => `0${"AIR 47".split("").map((c) => dots[c][r]).join("0")}0`);
  const n = rows[0].length;
  const sheet = ["0".repeat(n), ...rows, "0".repeat(n)];
  return (
    <section id="top" className="relative overflow-hidden bg-[#ffc300] text-[#0b2a6f]">
      <div className="px-5 pt-10 md:px-10 md:pt-14">
        <h1 className="font-archivo text-[clamp(3.6rem,11.6vw,14rem)] leading-[0.82] font-black tracking-[-0.055em] [word-spacing:0.14em]"><Reveal as="span" className="block">Crack JEE.</Reveal> <Reveal as="span" delay={0.1} className="block">With a plan.</Reveal></h1>
      </div>
      {/* the answer sheet: fill the right bubbles and it spells your rank */}
      <div className="mt-8 border-y-4 border-[#0b2a6f] bg-[#fff7dc] px-3 py-5 md:mt-10 md:px-10 md:py-8">
        <div className="grid gap-[0.28vw] md:gap-[0.45vw]" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} role="img" aria-label="An OMR answer sheet whose filled bubbles spell AIR 47">
          {sheet.flatMap((row, r) => row.split("").map((b, c) => (
            <span key={`${r}-${c}`} className="relative grid aspect-square place-items-center rounded-full border border-[#d9483b]/70 font-inter-tight text-[0.9vw] font-semibold text-[#d9483b]/80 md:border-[1.5px]">
              <span className="max-md:hidden">{"ABCD"[(c + r) % 4]}</span>
              {b === "1" && <span className="absolute -inset-[1px] animate-[bubble-in_.35s_ease-out_both] rounded-full bg-[#0b2a6f]" style={{ animationDelay: `${0.5 + c * 0.075 + r * 0.02}s` }} />}
            </span>
          )))}
        </div>
      </div>
      <div className="grid bg-[#0b2a6f] text-white md:grid-cols-[1.2fr_1fr]">
        <div className="px-5 py-12 font-inter-tight md:px-10 md:py-16">
          <p className="max-w-2xl text-xl leading-snug md:text-2xl">Classroom and live-online coaching for JEE Main &amp; Advanced from IIT-alumni faculty. Batches of 40, weekly tests, and a doubt desk open till 10 pm.</p>
          <div className="mt-8 flex flex-wrap gap-3 text-lg font-bold">
            <a href="#asat" className="bg-[#ffc300] px-7 py-4 text-[#0b2a6f] hover:bg-white">Take the scholarship test</a>
            <a href="#batches" className="border-2 border-white px-7 py-4 hover:bg-white hover:text-[#0b2a6f]">See batch timings</a>
          </div>
          <p className="mt-7 text-lg text-[#ffc300]">Admissions open for session 2026-28</p>
        </div>
        <div className="relative min-h-80 overflow-hidden"><Photo photo={p.about} priority sizes="(min-width:768px) 46vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section id="results" className="bg-white text-[#0b2a6f]">
      <div className="px-5 pt-20 md:px-10 md:pt-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-archivo text-[clamp(2.8rem,8vw,8.6rem)] leading-[0.86] font-black tracking-[-0.055em] [word-spacing:0.14em]">Our 2025 toppers</h2>
          <p className="font-inter-tight text-lg">Names shortened at students&apos; request.</p>
        </Reveal>
        <ol className="mt-12 border-t-4 border-[#0b2a6f]">
          {toppers.map(([n, rank, exam, prog]) => (
            <li key={n} className="group relative overflow-hidden border-b-4 border-[#0b2a6f]">
              <span className="absolute inset-0 origin-left scale-x-0 bg-[#ffc300] transition duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" aria-hidden />
              <Reveal variant="left" className="relative grid items-end gap-x-8 gap-y-1 py-5 md:grid-cols-[1.5fr_1fr_1fr] md:py-4">
                <p className="font-archivo text-[clamp(3.6rem,11vw,12rem)] leading-[0.82] font-black tracking-[-0.07em] whitespace-nowrap">{rank}</p>
                <h3 className="font-archivo text-3xl leading-none font-black md:pb-3 md:text-4xl">{n}</h3>
                <p className="font-inter-tight text-lg leading-tight md:pb-3 md:text-xl">{exam}<br />{prog}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-16 grid grid-cols-2 bg-[#0b2a6f] text-white md:grid-cols-4">
        {[[1240, "", "JEE Advanced selections"], [38, "", "students in top 500"], [96, "%", "students clear JEE Main"], [22, " yrs", "of results"]].map(([n, s, l]) => (
          <div key={l as string} className="border-white/25 px-5 py-10 max-md:odd:border-r md:border-r md:px-8 md:last:border-r-0"><CountUp to={n as number} suffix={s as string} className="font-archivo text-5xl font-black tracking-[-0.05em] text-[#ffc300] md:text-7xl" /><p className="mt-2 font-inter-tight text-lg leading-tight">{l as string}</p></div>
        ))}
      </div>
    </section>
  );
}

function Courses() {
  const c = [
    [BookOpenCheck, "2-year classroom", "Class 11 + 12 integrated with board prep.", "₹1,85,000 / yr"],
    [Clock3, "1-year intensive", "For Class 12 students starting late.", "₹1,95,000"],
    [Award, "Dropper batch", "Full-day programme with daily tests.", "₹1,75,000"],
    [Users, "Foundation (8–10)", "Olympiad and NTSE with JEE basics.", "₹68,000 / yr"],
  ] as const;
  return (
    <section id="courses" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <h2 className="font-archivo text-5xl font-black text-[#0b2a6f]">Courses</h2>
          <p className="mt-4 font-inter-tight text-[#0b2a6f]/65">Every course includes printed modules, 120+ tests on our app, and monthly parent-teacher meets.</p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden"><Photo photo={p.s.study} sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {c.map(([Icon, t, d, f], i) => (
            <Reveal key={t} delay={i * 0.06} className="border-l-4 border-[#ffc300] bg-[#f5f8ff] p-6 font-inter-tight">
              <Icon className="size-7 text-[#0b2a6f]" aria-hidden />
              <h3 className="mt-4 font-archivo text-2xl font-black text-[#0b2a6f]">{t}</h3>
              <p className="mt-1 text-sm text-[#0b2a6f]/65">{d}</p>
              <p className="mt-4 font-bold text-[#0b2a6f]">{f}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Batches() {
  return (
    <section id="batches" className="bg-[#0b2a6f] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-archivo text-5xl font-black text-white">Batch timings</h2></Reveal>
        <Tabs
          listClassName="mt-8 flex flex-wrap gap-2 font-inter-tight"
          tabClassName="border border-white/25 px-4 py-2.5 text-sm font-semibold text-white/75"
          activeClassName="text-[#0b2a6f]! border-transparent"
          indicatorClassName="bg-[#ffc300]"
          panelClassName="mt-8"
          tabs={Object.entries(batches).map(([label, rows]) => ({
            label,
            content: (
              <div className="overflow-x-auto bg-white">
                <table className="w-full min-w-[560px] text-left font-inter-tight text-sm">
                  <thead className="bg-[#f5f8ff] text-xs tracking-wider text-[#0b2a6f]/60 uppercase"><tr><th className="px-5 py-3">Batch</th><th className="px-5 py-3">Timing</th><th className="px-5 py-3">Where</th><th className="px-5 py-3">Seats</th></tr></thead>
                  <tbody>
                    {rows.map(([b, t, w, s]) => (
                      <tr key={b} className="border-t border-[#0b2a6f]/10">
                        <td className="px-5 py-4 font-bold text-[#0b2a6f]">{b}</td><td className="px-5 py-4">{t}</td><td className="px-5 py-4">{w}</td>
                        <td className="px-5 py-4"><span className={`px-2 py-1 text-xs font-bold ${s === "Open" ? "bg-[#dcfce7] text-[#15803d]" : s === "Waitlist" ? "bg-[#fee2e2] text-[#b91c1c]" : "bg-[#fef3c7] text-[#b45309]"}`}>{s}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ),
          }))}
        />
        <Reveal className="mt-12 flex items-center gap-5 bg-white/5 p-5 font-inter-tight">
          <span className="relative size-20 shrink-0 overflow-hidden rounded-full"><Photo photo={p.team[0]} sizes="80px" className="object-cover" frameClassName="absolute inset-0" /></span>
          <p className="text-white/80"><span className="block font-bold text-white">Saurabh Jain, IIT Bombay &apos;04</span>Head of Physics. &ldquo;We test every Sunday so nothing surprises you in January.&rdquo;</p>
        </Reveal>
      </div>
    </section>
  );
}

function Asat() {
  return (
    <section id="asat" className="bg-[#ffc300] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-archivo text-5xl font-black text-[#0b2a6f]">ASAT 2026 — win up to 90% scholarship</h2>
          <p className="mt-4 font-inter-tight text-[#0b2a6f]/80">Apex Scholarship Admission Test. Sundays in March and April, at our centres or online. Free to register.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden"><Photo photo={p.cta} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="bg-white p-6 font-inter-tight md:p-8"
          fields={[
            { name: "student", label: "Student name", type: "text", required: true, half: true },
            { name: "class", label: "Current class", type: "select", options: ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12", "12 passed"], required: true, half: true },
            { name: "phone", label: "Parent's mobile", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "mode", label: "Test mode", type: "select", options: ["Kota centre", "Jaipur centre", "Online"], required: true, half: true },
            { name: "date", label: "Preferred Sunday", type: "date", half: true },
          ]}
          labelClassName="text-sm font-semibold text-[#0b2a6f]"
          inputClassName="border-2 border-[#0b2a6f]/15 bg-[#f5f8ff] px-3.5 py-2.5 text-[#0b2a6f] focus:border-[#0b2a6f]"
          buttonClassName="w-full bg-[#0b2a6f] py-4 font-archivo font-black tracking-wide text-[#ffc300] uppercase hover:bg-[#081f52]"
          submitLabel="Register free"
          successClassName="text-[#0b2a6f]"
          successTitle="You're registered!"
          successMessage="Your admit card will arrive by SMS and email 3 days before the test."
        />
      </div>
    </section>
  );
}

function Week() {
  // hours after 9 am, drawn to scale on a 9 am to 8 pm day
  const blocks: [string, number, number, string, string][] = [
    ["Mon", 7, 3.5, "Physics & Maths lectures", "4:00 – 7:30 pm"], ["Tue", 7, 3, "Chemistry + doubt clinic", "4:00 – 7:00 pm"], ["Wed", 7, 3.5, "Physics & Maths lectures", "4:00 – 7:30 pm"],
    ["Thu", 7, 3, "Chemistry + doubt clinic", "4:00 – 7:00 pm"], ["Fri", 7, 3.5, "Physics & Maths lectures", "4:00 – 7:30 pm"], ["Sat", 0, 3, "Full-length mock test", "9:00 am – 12:00 pm"], ["Sun", 1, 3, "Test analysis & mentoring", "10:00 am – 1:00 pm"],
  ];
  const tone = (t: string) => (t.startsWith("Phy") ? "bg-[#0b2a6f] text-white" : t.startsWith("Chem") ? "bg-[#ffc300] text-[#0b2a6f]" : t.startsWith("Full") ? "bg-[#d9483b] text-white" : "bg-white text-[#0b2a6f] ring-4 ring-inset ring-[#0b2a6f]");
  return (
    <section id="week" className="bg-[#f5f8ff] px-5 py-20 font-inter-tight text-[#0b2a6f] md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="font-archivo text-[clamp(2.8rem,8vw,8.6rem)] leading-[0.86] font-black tracking-[-0.055em] [word-spacing:0.14em]">A week at Apex</h2>
        <ol className="mt-12 grid gap-2 md:grid-cols-7">
          {blocks.map(([d, at, len, t, h], i) => (
            <li key={d}>
              <p className="border-b-4 border-[#0b2a6f] pb-1 font-archivo text-2xl font-black">{d}</p>
              <div className="relative md:h-[36rem] md:bg-[repeating-linear-gradient(#0b2a6f26_0_1px,transparent_1px_9.0909%)]">
                <div className="md:absolute md:inset-x-0 md:top-(--t) md:h-(--h)" style={vars({ "--t": `${(at / 11) * 100}%`, "--h": `${(len / 11) * 100}%` })}><Reveal variant="clip" delay={i * 0.07} className="h-full">
                  <div className={`flex h-full flex-col justify-between gap-2 p-4 ${tone(t)}`}><h3 className="text-xl leading-[1.05] font-bold">{t}</h3><p className="text-base">{h}</p></div>
                </Reveal></div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-lg">Weekend batch and online live classes follow the same syllabus and tests.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-archivo text-5xl font-black text-[#0b2a6f]">Parent questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "How big are the batches?", content: "A maximum of 40 students per batch, grouped by entrance-test score so the pace suits everyone." },
              { title: "How will I track my child's progress?", content: "Test scores, attendance and rank trends land in the parent app after every weekly mock, plus a monthly meeting with the mentor." },
              { title: "Is there a refund if we leave?", content: "Fees are refunded pro rata within the first 30 days, no questions asked." },
            ]}
            itemClassName="mb-3 rounded-xl border-2 border-[#0b2a6f]/15"
            buttonClassName="px-5 py-4 font-archivo font-bold text-[#0b2a6f]"
            panelClassName="px-5 pb-5 text-[#0b2a6f]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#081f52] px-5 py-10 font-inter-tight text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-archivo font-black text-white">APEX <span className="text-[#ffc300]">IIT-JEE</span> ACADEMY</p>
        <p>Indra Vihar, Kota · Malviya Nagar, Jaipur · 0744 240 7700</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy01() {
  return (
    <div className="bg-[#f5f8ff]">
      <Header />
      <main>
        <Hero />
        <Results />
        <Courses />
        <Batches />
        <Week />
        <Faq />
        <Asat />
      </main>
      <Footer />
    </div>
  );
}
