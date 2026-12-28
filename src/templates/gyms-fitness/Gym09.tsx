import { ArrowUpRight, Quote } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Coach Arjun Rao — "Coach Personal Brand": off-white editorial, Instrument Serif accents, transformation stories. */

const p = getPhotos("gym-09");
const links = [
  { label: "About", href: "#about" },
  { label: "Stories", href: "#stories" },
  { label: "Coaching", href: "#coaching" },
  { label: "Apply", href: "#apply" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#111]/10 bg-[#f5f3ee]/90 font-archivo backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="text-lg font-bold tracking-tight text-[#111]">Arjun Rao<span className="font-display font-normal text-[#d4502b] italic"> coaching</span></a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#111]/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#d4502b]">{l.label}</a>
          ))}
        </nav>
        <a href="#apply" className="hidden rounded-full bg-[#111] px-5 py-2 text-sm text-white hover:bg-[#d4502b] md:inline-block">Apply</a>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#111]" panelClassName="bg-[#f5f3ee] text-[#111]" linkClassName="font-display text-4xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  /* A coach's red pen marks up the page: circled words, an underline, an arrow to the photo. */
  return (
    <section id="top" className="relative overflow-clip bg-[#f5f3ee] px-5 pt-10 pb-24 font-archivo text-[#111]">
      <div className="relative mx-auto max-w-[1500px]">
        <h1 className="relative z-10 text-[clamp(3.3rem,12.6vw,12.8rem)] leading-[0.82] font-bold tracking-[-0.07em]">
          <span className="block">Build a body</span>
          <span className="relative block w-fit">
            that <span className="relative inline-block font-display font-normal tracking-[-0.04em] text-[#c4401c] italic">keeps up
              <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="absolute -inset-x-[5%] -inset-y-[4%] h-[112%] w-[110%]" fill="none" aria-hidden><path className="fx-draw-in" pathLength={1} style={vars({ "--fx-d": "0.7s" })} d="M60 34C160-2 360 4 384 70S250 158 130 148-6 108 14 66 150 12 250 14" stroke="#c4401c" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
            </span>
          </span>
          <span className="block">with your life.</span>
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <p className="text-lg text-[#111]/85">I help busy professionals lose fat, build strength and stop restarting every January — with training and nutrition built around real schedules.</p>
            <p className="mt-3 text-sm">Online &amp; in-person coaching · Chennai</p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a href="#apply" className="inline-flex items-center gap-2 rounded-full bg-[#c4401c] px-7 py-4 text-white transition hover:bg-[#111]">Apply for coaching <ArrowUpRight className="size-4" aria-hidden /></a>
              <p className="text-sm"><strong className="text-2xl">640+</strong> clients coached</p>
            </div>
          </div>
          <div className="relative md:col-span-6 md:col-start-7 md:-mt-[14vw]">
            <Reveal variant="clip"><Photo photo={p.tall} priority sizes="(min-width:768px) 48vw, 100vw" frameClassName="aspect-[4/5] md:aspect-[5/6]" /></Reveal>
            <svg viewBox="0 0 500 600" className="pointer-events-none absolute inset-0 size-full" fill="none" stroke="#ff6a3d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path className="fx-draw-in" pathLength={1} style={vars({ "--fx-d": "1.4s" })} d="M-90 520C-40 560 20 550 50 500M50 500 28 512M50 500 54 526" />
              <path className="fx-draw-in" pathLength={1} style={vars({ "--fx-d": "1.8s" })} d="M250 40 190 330" strokeDasharray="none" />
              <path className="fx-draw-in" pathLength={1} style={vars({ "--fx-d": "2.1s" })} d="M400 470l22 26 50-66" />
            </svg>
            <p className="fx-pop absolute right-5 bottom-6 -rotate-3 bg-[#f5f3ee] px-3 py-1 font-display text-2xl text-[#c4401c] italic" style={vars({ "--fx-d": "2.3s" })}>good form!</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="overflow-clip bg-white px-5 py-24 font-archivo text-[#111] md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-display text-[clamp(5rem,20vw,19rem)] leading-[0.8] tracking-[-0.05em] text-[#c4401c] italic">Hi, I&apos;m Arjun.</h2>
        <p className="mt-14 text-3xl leading-[1.12] font-medium tracking-[-0.035em] md:ml-[16%] md:text-6xl">
          <span className="fx-ink" style={vars({ "--fx-on": "#111", "--fx-off": "#11111122" })}>Twelve years ago I was a 96 kg software engineer who got winded climbing to the third floor. I tried every crash diet going. What finally worked wasn&apos;t a programme. It was a coach who made the plan fit my life. Today I&apos;m a certified strength and nutrition coach — and I do the same for others.</span>
        </p>
        <div className="mt-14 flex flex-col justify-between gap-10 md:ml-[16%] md:flex-row md:items-end">
          <p className="font-display text-4xl italic md:text-5xl">No shakes to sell.<br />No six-week miracles.</p>
          <dl className="grid grid-cols-3 gap-8">
            {[["8 yrs", "coaching"], ["640+", "clients"], ["4.9★", "client rating"]].map(([v, l]) => (<div key={l} className="border-t-4 border-[#111] pt-2"><dd className="text-3xl font-bold tracking-tight md:text-4xl">{v}</dd><dt className="text-sm">{l}</dt></div>))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Stories() {
  const s = [
    { n: "Kavya, 34", r: "−14 kg in 7 months", q: "I stopped thinking of it as a diet. Arjun made it a lifestyle I actually like.", photo: p.s.strength },
    { n: "Rohan, 41", r: "First pull-up at 41", q: "I travel three weeks a month. The hotel-gym plans were a game changer.", photo: p.s.coaching },
    { n: "Meghna, 28", r: "Deadlift 0 → 110 kg", q: "I came in scared of the weights room. Now it's my favourite place.", photo: p.s.hiit },
  ];
  return (
    <section id="stories" className="bg-[#f5f3ee] px-5 py-24 font-archivo">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold tracking-tight text-[#111]">Client <span className="font-display font-normal text-[#d4502b] italic">stories</span></h2>
        <div className="mt-12 space-y-16">
          {s.map((x, i) => (
            <Reveal key={x.n} variant="up" className="grid items-center gap-8 md:grid-cols-12">
              <Photo photo={x.photo} sizes="(min-width:768px) 40vw, 100vw" frameClassName={`aspect-[4/3] md:col-span-5 ${i % 2 ? "md:order-last" : ""}`} />
              <div className="md:col-span-7">
                <Quote className="size-8 text-[#d4502b]" aria-hidden />
                <p className="mt-3 font-display text-4xl leading-tight text-[#111]">{x.q}</p>
                <p className="mt-5 text-sm text-[#111]/60"><strong className="text-[#111]">{x.n}</strong> · {x.r}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Coaching() {
  return (
    <section id="coaching" className="bg-[#111] px-5 py-24 font-archivo text-[#f5f3ee]">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-5xl font-bold tracking-tight">How <span className="font-display font-normal text-[#d4502b] italic">coaching</span> works</h2>
          <p className="mt-4 text-[#f5f3ee]/65">Minimum 3 months. I take on 6 new clients a month.</p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/15 p-6">
              <p className="text-sm text-white/60">Online</p>
              <p className="mt-2 text-3xl font-bold">₹9,000<span className="text-sm font-normal">/mo</span></p>
            </div>
            <div className="rounded-2xl bg-[#d4502b] p-6">
              <p className="text-sm text-white/80">Hybrid (2× in person)</p>
              <p className="mt-2 text-3xl font-bold">₹18,000<span className="text-sm font-normal">/mo</span></p>
            </div>
          </div>
        </div>
        <Accordion
          defaultOpen={0}
          items={[
            { title: "01 — Discovery call", content: "30 minutes to understand your goals, history, schedule and food preferences." },
            { title: "02 — Your plan", content: "Training built for your equipment and time, plus a flexible nutrition framework — not a meal plan." },
            { title: "03 — Weekly check-ins", content: "Video form reviews, progress photos, and adjustments every Sunday via the app." },
            { title: "04 — Independence", content: "The goal is that one day you won't need me. We build the habits to get you there." },
          ]}
          itemClassName="border-b border-white/15"
          buttonClassName="py-5 text-left text-xl font-semibold"
          panelClassName="pb-5 text-white/65"
        />
      </div>
    </section>
  );
}

function Apply() {
  return (
    <section id="apply" className="bg-[#f5f3ee] px-5 py-24 font-archivo">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-5xl font-bold tracking-tight text-[#111]">Apply for <span className="font-display font-normal text-[#d4502b] italic">coaching</span></h2>
        <ContactForm
          className="mt-10"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "goal", label: "Main goal", type: "select", options: ["Fat loss", "Build muscle", "Get stronger", "Improve health markers", "Sport performance"], required: true, half: true },
            { name: "format", label: "Format", type: "select", options: ["Online", "Hybrid (Chennai)"], required: true, half: true },
            { name: "why", label: "Why now?", type: "textarea", rows: 4, required: true },
          ]}
          labelClassName="text-sm font-semibold text-[#111]"
          inputClassName="rounded-xl border border-[#111]/15 bg-white px-4 py-3 text-[#111] focus:border-[#d4502b]"
          buttonClassName="rounded-full bg-[#111] px-10 py-4 text-white hover:bg-[#d4502b]"
          submitLabel="Send application"
          successTitle="Application received"
          successMessage="I personally read every one. Expect a reply within 48 hours — Arjun."
        />
      </div>
    </section>
  );
}

function Week() {
  const d = [
    ["Mon", "Training plan lands in your app, built around your calendar.", "Travelling Thursday, can we move legs?", "Done. Hotel-gym version is in."],
    ["Wed", "Form-check videos reviewed with voice notes within 24 hours.", "Squat video attached. Knees ok?", "voice"],
    ["Fri", "Nutrition check-in: photos, hunger and energy, not just calories.", "Had biryani twice this week.", "Good biryani? Then we plan for it."],
    ["Sun", "Weekly call: what worked, what didn't, next week's plan.", "Four sessions out of four!", "That's the week. Same again."],
  ];
  return (
    <section id="week" className="overflow-clip bg-[#c4401c] px-5 py-24 font-archivo text-white md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <h2 className="text-6xl leading-[0.85] font-bold tracking-[-0.06em] md:text-[10rem]">A week <span className="font-display font-normal italic">with me</span></h2>
        {/* the coaching happens in a chat, so show the chat */}
        <ol className="mt-16 grid gap-12 md:grid-cols-4 md:gap-6">
          {d.map(([day, t, q, a], i) => (
            <li key={day} className={i % 2 ? "md:mt-20" : ""}>
              <p className="font-display text-7xl italic">{day}</p>
              <p className="mt-3 min-h-20 text-lg">{t}</p>
              <div className="mt-6 space-y-3 text-[#111]" aria-label="Example conversation">
                <Reveal variant="left" delay={0.15}><p className="mr-8 w-fit rounded-3xl rounded-bl-md bg-white px-5 py-3">{q}</p></Reveal>
                <Reveal variant="right" delay={0.5}>
                  {a === "voice" ? (
                    <p className="ml-auto flex w-fit items-center gap-1 rounded-3xl rounded-br-md bg-[#111] px-5 py-4 text-white"><span className="sr-only">Voice note reply, 42 seconds</span>
                      <span className="flex h-6 items-center gap-[3px]" aria-hidden>{[8, 16, 11, 22, 14, 24, 9, 18, 12, 20, 7, 15].map((h, k) => (<span key={k} className="w-[3px] rounded bg-white" style={{ height: h }} />))}</span><span className="ml-2 text-sm" aria-hidden>0:42</span></p>
                  ) : (<p className="ml-auto w-fit rounded-3xl rounded-br-md bg-[#111] px-5 py-3 text-white">{a}</p>)}
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5f3ee] px-5 py-24 font-archivo">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.5fr]">
        <h2 className="text-5xl font-bold tracking-tight text-[#111]">
          Honest <span className="font-display font-normal italic">answers</span>
        </h2>
        <Reveal>
          <Accordion
            items={[
              { title: "Do I need a gym membership?", content: "No. Plans work with a full gym, a home setup or just bodyweight and a pair of dumbbells." },
              { title: "How fast will I see results?", content: "Most clients notice energy and strength changes in 3–4 weeks and visible body changes by week 8. I won't promise numbers I can't see yet." },
              { title: "Is there a minimum commitment?", content: "Three months. Real change takes that long, and it lets us build habits rather than a crash diet." },
              { title: "Do you coach in person?", content: "Limited in-person slots in Anna Nagar, Chennai, on weekday mornings. Everything else is online." },
            ]}
            itemClassName="border-b border-[#111]/15"
            buttonClassName="py-5 text-lg font-semibold text-[#111]"
            panelClassName="pb-5 text-[#111]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#111]/10 bg-[#f5f3ee] px-5 py-12 font-archivo text-sm text-[#111]/60">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row md:items-end">
        <p className="font-display text-5xl text-[#111] italic">Arjun Rao</p>
        <p>Strength &amp; nutrition coach · Chennai</p>
        <a href="mailto:coach@arjunrao.fit" className="hover:text-[#d4502b]">coach@arjunrao.fit</a>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Gym09() {
  return (
    <div className="bg-[#f5f3ee]">
      <Header />
      <main>
        <Hero />
        <About />
        <Stories />
        <Coaching />
        <Week />
        <Faq />
        <Apply />
      </main>
      <Footer />
    </div>
  );
}
