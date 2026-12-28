import { Coffee } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SplitWords, Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Brew Theory Coffee — "Third-Wave Café": oat paper, espresso brown, lab-notebook data, Fraunces + Space Grotesk. */

const p = getPhotos("restaurant-05");
const links = [
  { label: "Origins", href: "#origins" },
  { label: "Brew bar", href: "#brew" },
  { label: "Café", href: "#cafe" },
  { label: "Subscribe", href: "#subscribe" },
];

const origins = [
  { n: "Baba Budangiri", r: "Chikmagalur, Karnataka", alt: "1,450 m", proc: "Natural", notes: ["Jaggery", "Fig", "Cacao"], score: 86, ph: p.gallery[2] },
  { n: "Hillside Estate", r: "Bababudan Hills", alt: "1,500 m", proc: "Washed", notes: ["Orange", "Black tea", "Honey"], score: 87, ph: p.gallery[4] },
  { n: "Araku Valley", r: "Andhra Pradesh", alt: "1,100 m", proc: "Honey", notes: ["Red apple", "Caramel", "Spice"], score: 85, ph: p.gallery[1] },
];

function Header() {
  return (
    <header className="relative bg-[#f1e7da] font-space-grotesk">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b-2 border-[#1f150f] px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-fraunces text-2xl font-semibold text-[#1f150f]">
          <Coffee className="size-6 text-[#6b3e26]" aria-hidden /> brew theory
        </a>
        <nav aria-label="Primary" className="hidden gap-1 text-sm md:flex">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[#1f150f] hover:bg-[#1f150f] hover:text-[#f1e7da]">
              <span className="mr-1 text-[#6b3e26]">0{i + 1}</span>{l.label}
            </a>
          ))}
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#1f150f]" panelClassName="bg-[#f1e7da] text-[#1f150f] border-b-2 border-[#1f150f]" linkClassName="font-fraunces text-2xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f1e7da] px-5 py-14 md:px-10 md:py-20">
      {/* the ring every notebook in here ends up with */}
      <svg viewBox="0 0 400 400" className="pointer-events-none absolute -bottom-40 -left-32 w-[34rem] text-[#6b3e26]" aria-hidden>
        <circle cx="200" cy="200" r="170" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="12" strokeDasharray="700 60 200 20" />
        <circle cx="203" cy="198" r="160" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="4" />
      </svg>
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="font-space-grotesk text-xs tracking-[0.3em] text-[#6b3e26] uppercase">Specialty roaster &amp; café · Koramangala</p>
          <h1 className="mt-5 font-fraunces text-[clamp(3.2rem,8vw,7.8rem)] leading-[0.9] font-light tracking-[-0.03em] text-[#1f150f]">
            <SplitWords text="Coffee is chemistry you can drink." />
          </h1>
          <div className="mt-10 flex flex-wrap gap-3 font-space-grotesk text-sm font-bold">
            <a href="#brew" className="rounded-full bg-[#1f150f] px-7 py-4 text-[#f1e7da] hover:bg-[#6b3e26]">Pick a brew method</a>
            <a href="#subscribe" className="rounded-full border-2 border-[#1f150f] px-7 py-4 text-[#1f150f] hover:bg-[#1f150f] hover:text-[#f1e7da]">Beans by post</a>
          </div>
        </div>
        {/* a pour-over, running */}
        <div className="relative isolate mx-auto aspect-[4/5] w-full max-w-xl overflow-hidden rounded-[2.5rem]">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0 -z-10" />
          <div className="absolute inset-0 -z-10 bg-[#1f150f]/55" />
          <svg viewBox="0 0 400 500" className="absolute inset-0 size-full" role="img" aria-label="A pour-over coffee: water at 93 degrees, one part coffee to sixteen parts water, beans grown at an average of 1,450 metres">
            <defs>
              <clipPath id="r5-jug"><path d="M150 292h100l12 24c34 22 46 56 46 88 0 34-18 56-40 60H132c-22-4-40-26-40-60 0-32 12-66 46-88Z" /></clipPath>
            </defs>
            {/* water */}
            <path d="M200 0V104" stroke="#cfe4ea" strokeWidth="6" strokeLinecap="round" className="fx-dash" style={vars({ "--fx-dash": "14 4" })} />
            {/* dripper */}
            <path d="M104 104H296L226 232H174Z" fill="#f1e7da" />
            <path d="M120 116H280L254 162H146Z" fill="#4a2817" />
            <ellipse cx="200" cy="118" rx="78" ry="9" fill="#6b3e26" className="animate-[breathe_3s_ease-in-out_infinite]" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${142 + i * 29} 172 ${180 + i * 10} 226`} stroke="#c9b69c" strokeWidth="3" />)}
            <rect x="136" y="232" width="128" height="13" rx="6" fill="#d9a273" />
            {/* drops */}
            {[0, 1, 2].map((i) => <path key={i} d="M200 250c7 10 9 14 9 18a9 9 0 0 1-18 0c0-4 2-8 9-18Z" fill="#b0652f" className="animate-[pour-drop_1.5s_ease-in_infinite]" style={{ animationDelay: `-${i * 0.5}s` }} />)}
            {/* jug */}
            <g clipPath="url(#r5-jug)">
              <rect x="80" y="290" width="240" height="180" fill="#f1e7da" fillOpacity="0.16" />
              <g className="animate-[jug-fill_9s_ease-out_both]">
                <path d="M40 340c30-10 50 10 80 0s50 10 80 0 50 10 80 0 50 10 80 0V480H40Z" fill="#8a4a20" className="animate-[carriage_3s_ease-in-out_infinite_alternate]" />
              </g>
            </g>
            <path d="M150 292h100l12 24c34 22 46 56 46 88 0 34-18 56-40 60H132c-22-4-40-26-40-60 0-32 12-66 46-88Z" fill="none" stroke="#f1e7da" strokeWidth="5" />
            <path d="M306 350c44-8 54 76-6 84" fill="none" stroke="#f1e7da" strokeWidth="9" />
            {/* call-outs */}
            <g stroke="#d9a273" strokeWidth="2" fill="none">
              <path d="M206 50H268M286 140H314M92 400H64" pathLength={1} className="fx-draw-in" />
            </g>
          </svg>
          {[
            ["93°C", "brew temp", "top-[5%] right-[6%]"],
            ["1 : 16", "coffee to water", "top-[27%] right-[4%] text-right"],
            ["1,450m", "avg altitude", "bottom-[6%] left-[6%]"],
          ].map(([v, l, pos]) => (
            <p key={l} className={`absolute rounded-xl bg-[#f1e7da] px-2.5 py-1.5 font-space-grotesk md:px-4 md:py-2 text-[#1f150f] ${pos}`}>
              <span className="block font-bold md:text-3xl">{v}</span>
              <span className="text-xs">{l}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Origins() {
  return (
    <section id="origins" className="bg-[#1f150f] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-fraunces text-5xl text-[#f1e7da] md:text-6xl">Single origins, <em className="text-[#d9a273]">this month</em></h2>
          <p className="font-space-grotesk text-sm text-[#f1e7da]/60">Roasted Tuesdays · 250g bags from ₹650</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {origins.map((o) => (
            <StaggerItem key={o.n}>
              <Tilt>
                <article className="overflow-hidden rounded-2xl bg-[#f1e7da] font-space-grotesk text-[#1f150f]">
                  <div className="relative aspect-[16/10]">
                    <Photo photo={o.ph} sizes="(min-width:768px) 32vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                    <span className="absolute top-3 right-3 rounded-full bg-[#1f150f] px-3 py-1 text-xs text-[#f1e7da]">Cup score {o.score}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-fraunces text-2xl">{o.n}</h3>
                    <p className="text-sm text-[#1f150f]/60">{o.r}</p>
                    <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                      <div className="rounded-lg bg-[#1f150f]/5 p-2"><dt className="text-xs text-[#1f150f]/50">Altitude</dt><dd className="font-bold">{o.alt}</dd></div>
                      <div className="rounded-lg bg-[#1f150f]/5 p-2"><dt className="text-xs text-[#1f150f]/50">Process</dt><dd className="font-bold">{o.proc}</dd></div>
                    </dl>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {o.notes.map((n) => <span key={n} className="rounded-full border border-[#6b3e26] px-3 py-1 text-xs text-[#6b3e26]">{n}</span>)}
                    </div>
                  </div>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Brew() {
  const methods = [
    ["V60", "Clean, bright, tea-like", "3:00", "₹260"],
    ["AeroPress", "Full body, low acidity", "2:00", "₹240"],
    ["Chemex", "Sweet, for two", "4:30", "₹420"],
    ["Cold brew", "18-hour steep, on tap", "18h", "₹280"],
  ];
  return (
    <section id="brew" className="bg-[#f1e7da] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl text-[#1f150f]">The brew bar</h2>
          <p className="mt-4 max-w-md font-space-grotesk text-[#1f150f]/70">Pick a bean, pick a method. Our baristas weigh every dose to a tenth of a gram and time every pour.</p>
          <table className="mt-10 w-full font-space-grotesk text-sm">
            <thead>
              <tr className="border-b-2 border-[#1f150f] text-left text-xs tracking-wider text-[#1f150f]/60 uppercase">
                <th className="py-2">Method</th><th>Cup</th><th>Time</th><th className="text-right">Price</th>
              </tr>
            </thead>
            <tbody>
              {methods.map(([m, c, t, pr]) => (
                <tr key={m} className="border-b border-[#1f150f]/15 text-[#1f150f]">
                  <td className="py-4 font-fraunces text-lg">{m}</td>
                  <td className="text-[#1f150f]/70">{c}</td>
                  <td className="tabular-nums">{t}</td>
                  <td className="text-right font-bold">{pr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="relative mt-12 aspect-[3/4] overflow-hidden rounded-2xl">
            <Photo photo={p.tall} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
          <Reveal variant="clip" delay={0.15} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Photo photo={p.s.coffee} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Cafe() {
  return (
    <section id="cafe" className="bg-[#e7d8c4] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {[
          [p.about, "The room", "Long tables, fast Wi-Fi, plugs at every seat. Laptops welcome till 5pm."],
          [p.s.dessert, "From the oven", "Banana bread, cardamom buns and a basque cheesecake baked every morning."],
          [p.gallery[3], "Latte art Fridays", "Watch our baristas throw down — free cortado for the best rosetta."],
        ].map(([ph, t, d], i) => (
          <Reveal key={t as string} delay={i * 0.1} className="rounded-2xl bg-[#f1e7da] p-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Photo photo={ph as typeof p.hero} sizes="(min-width:768px) 32vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
            </div>
            <h3 className="mt-5 font-fraunces text-2xl text-[#1f150f]">{t as string}</h3>
            <p className="mt-2 font-space-grotesk text-sm text-[#1f150f]/70">{d as string}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Subscribe() {
  return (
    <section id="subscribe" className="bg-[#6b3e26] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl text-[#f1e7da]">Fresh beans, every fortnight.</h2>
          <p className="mt-5 font-space-grotesk text-[#f1e7da]/75">Roasted to order and shipped within 48 hours anywhere in India. Pause or skip anytime. From ₹1,100 / month.</p>
        </Reveal>
        <ContactForm
          className="font-space-grotesk"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "brew", label: "How do you brew?", type: "select", options: ["Espresso machine", "Pour-over", "AeroPress", "French press", "Moka pot"], required: true, half: true },
            { name: "grind", label: "Grind", type: "select", options: ["Whole bean", "Ground for my method"], required: true, half: true },
          ]}
          labelClassName="text-xs tracking-wider text-[#f1e7da]/70 uppercase"
          inputClassName="rounded-xl border-2 border-[#f1e7da]/30 bg-transparent px-4 py-3 text-[#f1e7da] focus:border-[#f1e7da] [&_option]:text-[#1f150f]"
          buttonClassName="w-full rounded-xl bg-[#f1e7da] py-4 font-bold text-[#1f150f] hover:bg-white"
          submitLabel="Start my subscription"
          successClassName="text-[#f1e7da]"
          successTitle="You're on the list"
          successMessage="We'll email your first roast date and payment link."
        />
      </div>
    </section>
  );
}

function Recipe() {
  const r = [
    ["Do", "Dose", "18 g", "#d9a273", "md:col-start-1"],
    ["Yi", "Yield", "36 g", "#c98755", "md:col-start-2"],
    ["Ti", "Time", "28 s", "#b98f6a", "md:col-start-5"],
    ["Te", "Temp", "93 °C", "#d9a273", "md:col-start-6"],
    ["Gr", "Grind", "Fine, 2.4", "#e2bd93", "md:col-start-3 md:row-start-3"],
    ["Ra", "Ratio", "1 : 2", "#c98755", "md:col-start-4 md:row-start-3"],
  ];
  return (
    <section id="recipe" className="bg-[#1f150f] px-5 py-24 font-space-grotesk md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.3em] text-[#d9a273] uppercase">Lab note #047</p>
        <h2 className="mt-3 font-fraunces text-5xl tracking-[-0.03em] text-[#f1e7da] md:text-8xl">Today&apos;s espresso recipe</h2>
        {/* the periodic table of one good shot */}
        <div className="mt-14 grid grid-cols-2 gap-2 sm:grid-cols-3 md:auto-rows-fr md:grid-cols-6 md:gap-3">
          {r.map(([s, k, v, c, pos], i) => (
            <div key={k} className={`group relative aspect-square p-4 text-[#1f150f] transition-transform duration-500 hover:z-10 hover:scale-110 md:row-start-1 ${pos}`} style={{ background: c }}>
              <p className="flex justify-between text-sm font-bold"><span>{i + 1}</span><span>{k}</span></p>
              <p className="mt-1 font-fraunces text-6xl leading-none tracking-[-0.04em] lg:text-7xl">{s}</p>
              <p className="absolute bottom-4 left-4 text-lg font-bold lg:text-xl">{v}</p>
            </div>
          ))}
          <p className="col-span-full self-center py-4 text-lg text-[#f1e7da]/85 md:col-span-4 md:col-start-2 md:row-start-2 md:text-center md:text-2xl">Our house blend, dialled in at 7 a.m. Ethiopia Guji for brightness, Chikmagalur for body.</p>
        </div>
      </div>
    </section>
  );
}

function Workshops() {
  const w = [
    ["Home espresso 101", "Sat 10:00", "₹2,200", "Dialling in, milk texture and cleaning your machine.", "#d9a273"],
    ["Pour-over clinic", "Sun 11:00", "₹1,500", "V60, Kalita and Chemex side by side.", "#f1e7da"],
    ["Cupping session", "First Fri 18:00", "₹900", "Taste six origins blind and score them like a buyer.", "#c4b08f"],
  ];
  return (
    <section id="workshops" className="bg-[#6b3e26] px-5 py-24 font-space-grotesk md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fraunces text-5xl text-[#f1e7da] md:text-8xl">Brew workshops</h2>
        {/* three bags on the shelf */}
        <div className="mt-16 grid gap-8 md:grid-cols-3 md:items-end">
          {w.map(([t, d, pr, s, c], i) => (
            <article key={t} className="group text-[#1f150f] transition-transform duration-500 hover:-translate-y-4">
              <div className="mx-3 h-9 border-b-2 border-dashed border-[#1f150f]/40" style={{ background: `color-mix(in oklab, ${c}, #000 14%)` }} aria-hidden />
              <div className={`flex flex-col px-7 pt-6 pb-8 shadow-[inset_18px_0_18px_-14px_#0004,inset_-18px_0_18px_-14px_#0004,0_30px_40px_-20px_#0009] [clip-path:polygon(3%_0,97%_0,100%_8%,98%_100%,2%_100%,0_8%)] ${["min-h-[25rem]", "min-h-[29rem]", "min-h-[25rem]"][i]}`} style={{ background: c }}>
                <span className="mx-auto size-5 rounded-full border-[5px] border-[#1f150f]/70" aria-hidden />
                <p className="mt-6 self-center rounded-full bg-[#1f150f] px-4 py-1.5 text-sm font-bold text-[#f1e7da]">{d}</p>
                <h3 className="mt-6 text-center font-fraunces text-4xl leading-none">{t}</h3>
                <p className="mt-4 text-center">{s}</p>
                <p className="mt-auto border-t-2 border-[#1f150f] pt-4 text-center text-2xl font-bold">{pr}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="h-5 rounded-b-md bg-[#3b2114] shadow-xl" aria-hidden />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1f150f] px-5 py-10 font-space-grotesk text-sm text-[#f1e7da]/60 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-fraunces text-xl text-[#f1e7da]">brew theory</p>
        <p>80 Feet Rd, Koramangala 4th Block, Bengaluru · 7am – 9pm</p>
        <a href="mailto:hello@brewtheory.in" className="hover:text-[#d9a273]">hello@brewtheory.in</a>
      </div>
    </footer>
  );
}

export default function Restaurant05() {
  return (
    <div className="bg-[#f1e7da]">
      <Header />
      <main>
        <Hero />
        <Origins />
        <Brew />
        <Cafe />
        <Recipe />
        <Workshops />
        <Subscribe />
      </main>
      <Footer />
    </div>
  );
}
