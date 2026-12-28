import { Check } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Core Pilates Studio — "Soft Sculpt": blush & cream, soft curves, Fraunces + Figtree, reformer packs. */

const p = getPhotos("gym-06");
const links = [
  { label: "Method", href: "#method" },
  { label: "Class packs", href: "#packs" },
  { label: "FAQ", href: "#faq" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-[#f8ece6]/85 px-6 py-3 font-figtree shadow-sm backdrop-blur">
        <a href="#top" className="font-fraunces text-2xl text-[#3d2b26] italic">core<span className="text-[#c97c68]">.</span></a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#3d2b26]/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#c97c68]">{l.label}</a>
          ))}
        </nav>
        <a href="#book" className="hidden rounded-full bg-[#c97c68] px-5 py-2 text-sm text-white hover:bg-[#3d2b26] md:inline-block">Book intro</a>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#3d2b26]" panelClassName="bg-[#f8ece6] text-[#3d2b26] rounded-t-[2rem]" linkClassName="font-fraunces text-3xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  /* The photo rides like a reformer carriage, stretching the spring behind it. */
  return (
    <section id="top" className="relative overflow-clip bg-[#f8ece6] px-5 pt-28 pb-24 font-figtree text-[#3d2b26]">
      <div aria-hidden className="absolute -top-40 -right-40 size-[44rem] animate-[breathe_9s_ease-in-out_infinite] rounded-[46%_54%_60%_40%/50%_44%_56%_50%] bg-[#efd3c7]" />
      <div aria-hidden className="absolute -bottom-52 -left-40 size-[34rem] animate-[breathe_11s_ease-in-out_infinite] rounded-[60%_40%_44%_56%] bg-[#f3ddd2]" />
      <div className="relative mx-auto max-w-[1400px]">
        <h1 className="relative z-10 font-fraunces text-[clamp(3.4rem,12.5vw,12.5rem)] leading-[0.82] font-light tracking-[-0.065em]">
          <SplitWords text="Strength" className="block" />
          <SplitWords text="that feels" className="block md:pl-[8vw]" delay={0.12} />
          <SplitWords text="soft." className="block text-[#b9614b] italic md:pl-[2vw]" delay={0.3} />
        </h1>
        <div className="relative mt-8 md:-mt-[27vw] md:ml-[44%]">
          <div className="absolute top-[68%] right-[62%] hidden w-[60vw] -translate-y-1/2 md:block"><Spring className="h-14 w-full origin-left animate-[spring-pull_6s_cubic-bezier(.5,0,.5,1)_infinite_alternate]" /></div>
          <div className="animate-[carriage_6s_cubic-bezier(.5,0,.5,1)_infinite_alternate]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 48vw, 100vw" frameClassName="aspect-[4/5] rounded-[14rem_14rem_2.5rem_2.5rem] md:h-[82vh] md:aspect-auto md:w-[36vw]" />
          </div>
          <div className="mt-2 h-2 rounded-full bg-[#3d2b26]/15 md:w-[44vw]" aria-hidden />
        </div>
        <div className="relative mt-8 max-w-sm md:absolute md:bottom-0 md:left-0">
          <p className="text-lg text-[#3d2b26]/90">Reformer, mat and tower Pilates in a sunlit Khar studio. Classes of six, so every spring gets a correction.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#book" className="rounded-full bg-[#3d2b26] px-7 py-4 text-sm text-[#f8ece6] transition hover:bg-[#b9614b]">Intro trio · ₹2,999</a>
            <a href="#packs" className="rounded-full border border-[#3d2b26]/40 bg-[#f8ece6]/80 px-7 py-4 text-sm transition hover:border-[#b9614b]">See class packs</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Method() {
  const m = [
    { t: "Reformer", d: "Spring-loaded resistance for long, lean strength.", photo: p.gallery[0], c: "#efd3c7" },
    { t: "Mat", d: "Classical sequence. Just you, gravity and breath.", photo: p.s.yoga, c: "#e5bfb0" },
    { t: "Tower & barre", d: "Precision work for posture and the deep core.", photo: p.s.coaching, c: "#d9a08d" },
  ];
  return (
    <section id="method" className="bg-white px-3 py-24 font-figtree text-[#3d2b26] md:px-5">
      <h2 className="text-center font-fraunces text-6xl font-light tracking-[-0.05em] md:text-9xl">The <em>method</em></h2>
      <div className="fx-stack mx-auto mt-14 max-w-[1400px]" style={vars({ "--fx-top": "6rem", "--fx-step": "1.4rem" })}>
        {m.map((x, i) => (
          <article key={x.t} style={vars({ "--i": i })} className="pb-6">
            <div className="grid overflow-hidden rounded-[3rem] md:h-[70vh] md:min-h-[460px] md:grid-cols-2" style={{ background: x.c }}>
              <div className="flex flex-col justify-between gap-8 p-8 md:p-12">
                <h3 className="font-fraunces text-6xl leading-[0.9] font-light tracking-[-0.05em] italic md:text-8xl">{x.t}</h3>
                <p className="max-w-xs text-xl">{x.d}</p>
              </div>
              <Photo photo={x.photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName={["aspect-[4/3] rounded-[50%_0_0_50%] md:aspect-auto md:h-full", "aspect-[4/3] rounded-[50%_50%_0_0] md:aspect-auto md:h-full", "aspect-[4/3] rounded-[0_50%_50%_50%] md:aspect-auto md:h-full"][i]} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Packs() {
  const k = [
    { n: "Intro trio", pr: "₹2,999", d: "3 reformer classes · 21 days", f: ["Posture assessment", "Grip socks included"] },
    { n: "Ten pack", pr: "₹11,500", d: "10 classes · 60 days", f: ["Any class type", "Bring-a-friend pass"], hot: true },
    { n: "Unlimited", pr: "₹14,900", d: "Every class · 30 days", f: ["Priority booking", "Monthly 1:1 check-in"] },
  ];
  return (
    <section id="packs" className="bg-[#f8ece6] px-5 py-24 font-figtree">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-fraunces text-5xl font-light text-[#3d2b26]">Class <em>packs</em></h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {k.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className={`rounded-[2rem] p-8 ${x.hot ? "bg-[#c97c68] text-white" : "bg-white text-[#3d2b26]"}`}>
              <h3 className="font-fraunces text-3xl">{x.n}</h3>
              <p className="mt-1 text-sm opacity-70">{x.d}</p>
              <p className="mt-6 font-fraunces text-5xl font-light">{x.pr}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {x.f.map((f) => (
                  <li key={f} className="flex items-center gap-2"><Check className="size-4" aria-hidden /> {f}</li>
                ))}
              </ul>
              <a href="#book" className={`mt-8 block rounded-full py-3 text-center text-sm ${x.hot ? "bg-white text-[#c97c68]" : "bg-[#3d2b26] text-white"}`}>Choose</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-figtree">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5] rounded-t-full" />
        </Reveal>
        <div>
          <h2 className="font-fraunces text-5xl font-light text-[#3d2b26]">Good <em>questions</em></h2>
          <Accordion
            defaultOpen={0}
            className="mt-8"
            items={[
              { title: "I've never done Pilates. Where do I start?", content: "The Intro Trio — three reformer classes where we teach set-up, springs and breath before you join regular classes." },
              { title: "Is it safe during pregnancy?", content: "Yes, with clearance from your doctor. Meher runs dedicated pre- and post-natal reformer sessions on Tuesdays and Fridays." },
              { title: "What should I wear?", content: "Fitted clothing and grip socks (we sell them at the desk for ₹450)." },
              { title: "What's your cancellation policy?", content: "Cancel up to 12 hours before class for a full credit back to your pack." },
            ]}
            itemClassName="border-b border-[#3d2b26]/10"
            buttonClassName="py-5 text-left font-fraunces text-xl text-[#3d2b26]"
            panelClassName="pb-5 text-[#3d2b26]/70"
          />
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#f8ece6] px-5 py-24 font-figtree">
      <div className="mx-auto max-w-2xl rounded-[2.5rem] bg-white p-8 shadow-xl shadow-[#c97c68]/10 md:p-12">
        <h2 className="text-center font-fraunces text-4xl font-light text-[#3d2b26]">Book your <em>intro</em></h2>
        <ContactForm
          className="mt-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "time", label: "Preferred time", type: "select", options: ["Early morning (6–8am)", "Mid-morning (9–11am)", "Evening (5–8pm)", "Weekends"], required: true },
          ]}
          labelClassName="text-sm text-[#3d2b26]/70"
          inputClassName="rounded-2xl border border-[#3d2b26]/10 bg-[#f8ece6]/50 px-4 py-3 text-[#3d2b26] focus:border-[#c97c68]"
          buttonClassName="w-full rounded-full bg-[#c97c68] py-4 text-white hover:bg-[#3d2b26]"
          submitLabel="Reserve intro trio"
          successTitle="So happy you're here ✨"
          successMessage="We'll send class times and what to bring by WhatsApp."
        />
      </div>
    </section>
  );
}

function Benefits() {
  const b = [
    ["Posture", "Longer through the spine and softer through the shoulders, usually within six weeks."],
    ["Core strength", "Deep abdominal and pelvic-floor work that supports everything else you do."],
    ["Mobility", "Hips and hamstrings that move freely, without forcing a stretch."],
    ["Recovery", "Low-impact strength that's kind to joints, backs and post-natal bodies."],
  ];
  return (
    <section id="benefits" className="overflow-clip bg-[#f8ece6] px-5 py-24 font-figtree text-[#3d2b26] md:py-32">
      <h2 className="text-center font-fraunces text-6xl font-light tracking-[-0.05em] md:text-9xl">What <em>changes</em></h2>
      <div className="relative mx-auto mt-16 max-w-6xl">
        {/* the spine: vertebrae follow its natural curve */}
        <svg viewBox="0 0 200 1200" className="absolute top-0 left-2 h-full w-20 md:left-1/2 md:w-52 md:-translate-x-1/2" preserveAspectRatio="none" fill="none" aria-hidden>
          <path className="fx-draw" pathLength={1} d="M100 0C150 150 150 250 100 380S40 620 90 780 160 1000 100 1200" stroke="#c97c68" strokeWidth="4" vectorEffect="non-scaling-stroke" />
          {Array.from({ length: 20 }).map((_, i) => { const y = 30 + i * 60; const x = 100 + Math.round(38 * Math.sin((y / 1200) * Math.PI * 2.6)); return <rect key={i} x={x - 26 - i} y={y - 15} width={52 + i * 2} height="30" rx="15" fill={i % 5 ? "#e5bfb0" : "#c97c68"} />; })}
        </svg>
        <ol className="relative">
          {b.map(([t, d], i) => (
            <li key={t} className={`flex min-h-52 items-center pl-28 md:min-h-64 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-32" : "md:pr-32 md:text-right"}`}>
              <Reveal variant={i % 2 ? "right" : "left"}>
                <h3 className="font-fraunces text-4xl font-light tracking-[-0.04em] italic md:text-6xl">{t}</h3>
                <p className="mt-3 text-lg text-[#3d2b26]/85">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Kind() {
  const q = [
    ["After two kids my back finally stopped aching. The six-person classes mean someone is always checking my form.", "Meghna, member for 1 year"],
    ["I came for rehab after a knee surgery and stayed because it's the calmest hour of my week.", "Rohan, member for 8 months"],
  ];
  return (
    <section id="kind-words" className="bg-[#efd3c7] px-5 py-24 font-figtree">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        {q.map(([t, n], i) => (
          <Reveal key={n} variant="fade" delay={i * 0.12} className="rounded-[2.5rem] bg-[#f8ece6] p-10">
            <p className="font-fraunces text-2xl leading-snug font-light text-[#3d2b26]">&ldquo;{t}&rdquo;</p>
            <p className="mt-6 text-sm font-semibold text-[#c97c68]">{n}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Spring({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 60" preserveAspectRatio="none" className={className} fill="none" aria-hidden>
      <path d={`M0 30h14${Array.from({ length: 18 }).map((_, i) => `C${14 + i * 20.6 + 4} -8 ${14 + i * 20.6 + 26} -8 ${14 + i * 20.6 + 22} 30S${14 + i * 20.6 + 8} 68 ${14 + i * 20.6 + 20.6} 30`).join("")}H400`} stroke="#c97c68" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="bg-[#3d2b26] px-5 py-14 text-center font-figtree text-sm text-[#f8ece6]/70">
      <p className="font-fraunces text-5xl text-[#f8ece6] italic">core<span className="text-[#c97c68]">.</span></p>
      <p className="mt-4">14th Road, Khar West, Mumbai 400052 · <a href="tel:+919820998877" className="hover:text-white">98209 98877</a></p>
      <p className="mt-6 text-xs">© 2026 Core Pilates Studio</p>
    </footer>
  );
}

export default function Gym06() {
  return (
    <div className="bg-[#f8ece6]">
      <Header />
      <main>
        <Hero />
        <Method />
        <Packs />
        <Benefits />
        <Kind />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
