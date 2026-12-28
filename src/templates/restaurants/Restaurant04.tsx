import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CounterSeats } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Kōji Ramen Bar — "Tokyo Night": black, neon red, vertical Japanese type, Six Caps + Space Grotesk. */

const p = getPhotos("restaurant-04");
const links = [
  { label: "Bowls", href: "#bowls" },
  { label: "Broth", href: "#broth" },
  { label: "Counter", href: "#counter" },
];

const bowls = [
  { jp: "豚骨", n: "Tonkotsu Kuro", d: "18-hour pork bone broth, black garlic oil, chashu, ajitama", pr: "₹690", ph: p.gallery[3] },
  { jp: "醤油", n: "Shoyu Classic", d: "Chicken & dashi, aged soy tare, menma, nori", pr: "₹590", ph: p.gallery[0] },
  { jp: "辛味噌", n: "Spicy Miso", d: "Red miso, chilli oil, minced pork, corn, butter", pr: "₹640", ph: p.s.mains },
  { jp: "野菜", n: "Yasai Shio", d: "Kombu & shiitake broth, charred greens, tofu", pr: "₹540", ph: p.tall },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b0b0d]/90 font-space-grotesk backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center bg-[#ff3b30] text-xl font-bold text-[#0b0b0d]">麹</span>
          <span className="font-six-caps text-3xl tracking-widest text-[#f2f2f2]">KŌJI RAMEN</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-xs tracking-[0.3em] text-[#f2f2f2]/70 uppercase md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff3b30]">{l.label}</a>)}
          <a href="#counter" className="border border-[#ff3b30] px-5 py-2 text-[#ff3b30] shadow-[0_0_14px_rgba(255,59,48,0.5)] hover:bg-[#ff3b30] hover:text-[#0b0b0d]">Book a stool</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#ff3b30]" panelClassName="bg-[#0b0b0d] text-[#f2f2f2] border-t border-[#ff3b30]" linkClassName="font-six-caps text-5xl tracking-widest" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[94svh] flex-col justify-end overflow-hidden bg-[#0b0b0d]">
      <Photo photo={p.hero} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0b0b0d_12%,#0b0b0dcc_45%,transparent_85%)]" />
      {/* noren: you duck under it to come in */}
      <div className="absolute inset-x-0 top-0 h-60 md:h-[19rem]" aria-hidden>
        <div className="relative z-10 h-4 bg-[linear-gradient(#a9764a,#5a3a20)] shadow-[0_6px_12px_#000a]" />
        <div className="mx-auto grid h-full max-w-[92rem] grid-cols-4 gap-1.5 px-2 md:gap-3 md:px-8">
          {["ラ", "ー", "メ", "ン"].map((k, i) => (
            <div key={k} className="fx-sway h-full" style={vars({ "--fx-deg": `${1.4 + (i % 2) * 0.8}deg`, "--fx-t": `${3.6 + i * 0.5}s`, "--fx-o": "50% 0%" })}>
              <div className="grid h-full origin-top animate-[unroll_1.1s_cubic-bezier(0.16,1,0.3,1)_both] place-items-center bg-[linear-gradient(100deg,#0004,transparent_18%_40%,#0003_55%,transparent_75%,#0004),linear-gradient(#ff3b30,#c81d14)] shadow-[0_24px_40px_#000a]" style={{ animationDelay: `${i * 0.12}s` }}>
                <span className="text-[17vw] leading-none font-black text-white md:text-[min(15vw,14rem)]">{k}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-7xl items-end gap-8 px-5 pt-[17rem] pb-16 md:pt-[20.5rem] md:grid-cols-[1fr_20rem] md:px-10">
        <h1 className="font-six-caps text-[clamp(7.5rem,21vw,17rem)] leading-[0.8] text-[#f2f2f2] uppercase">
          <span className="block">Slurp</span>
          <span className="block whitespace-nowrap">after <span className="text-[#ff3b30] [text-shadow:0_0_40px_rgba(255,59,48,0.9)]">dark.</span></span>
        </h1>
        <div className="font-space-grotesk md:pb-4">
          <p className="inline-flex items-center gap-2 border border-[#ff3b30] px-3 py-1.5 text-xs tracking-[0.2em] text-[#ff6a61] uppercase"><span className="fx-blink size-2 rounded-full bg-[#ff3b30]" />Till 2am Thu – Sat · Lower Parel</p>
          <p className="mt-5 text-[#f2f2f2]/85">Twelve stools around an open kitchen. Four broths. Noodles pulled to order. No reservations — except the ones you make below.</p>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="border-y border-[#ff3b30] bg-[#ff3b30] py-3 text-[#0b0b0d]">
      <Marquee speed={30}>
        {["豚骨 TONKOTSU", "醤油 SHOYU", "味噌 MISO", "塩 SHIO", "替玉 KAEDAMA +₹110", "餃子 GYOZA"].map((t) => (
          <span key={t} className="mx-8 font-six-caps text-3xl tracking-widest">{t} ●</span>
        ))}
      </Marquee>
    </div>
  );
}

function Bowls() {
  return (
    <section id="bowls" className="bg-[#0b0b0d] pt-24">
      <h2 className="mx-auto max-w-7xl px-5 font-six-caps text-8xl tracking-wider text-[#f2f2f2] uppercase md:px-10 md:text-[11rem] md:leading-none">The four bowls</h2>
      <div className="fx-panels mt-10 h-[170vh] flex-col gap-1.5 [--fx-open:1.2] md:h-[86vh] md:flex-row md:[--fx-open:3.2]">
        {bowls.map((b) => (
          <article key={b.n} tabIndex={0} className="group relative isolate min-h-0 overflow-hidden outline-none">
            <Photo photo={b.ph} sizes="(min-width:768px) 55vw, 100vw" className="object-cover transition duration-700 md:grayscale-[70%] md:group-hover:grayscale-0 md:group-focus:grayscale-0" frameClassName="absolute inset-0 -z-10" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0b0b0d_5%,#0b0b0d99_35%,transparent_65%)]" />
            <span className="absolute top-6 left-6 bg-[#ff3b30] px-2 py-4 text-3xl font-bold text-white [writing-mode:vertical-rl] md:text-5xl" lang="ja">{b.jp}</span>
            <div className="fx-open absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 md:w-[50vw] md:max-w-[46rem] md:p-10">
              <div>
                <h3 className="font-six-caps text-6xl tracking-wide text-white uppercase md:text-8xl">{b.n}</h3>
                <p className="mt-2 max-w-sm font-space-grotesk text-white/85">{b.d}</p>
              </div>
              <p className="font-six-caps text-6xl text-[#ff6a61] md:text-8xl">{b.pr}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Broth() {
  const steps = [
    ["00:00", "Pork trotters & bones blanched, scrubbed", 0],
    ["02:00", "Rolling boil begins — never a simmer", 2],
    ["12:00", "Collagen emulsifies; broth turns milk-white", 12],
    ["18:00", "Strained, seasoned with tare, served", 17],
  ] as const;
  return (
    <section id="broth" className="relative isolate overflow-clip bg-[#141418] px-5 py-24 md:px-10 md:py-36">
      <Photo photo={p.s.chef} sizes="100vw" className="object-cover opacity-25" frameClassName="absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl">
        <h2 className="font-six-caps text-8xl tracking-wider text-[#f2f2f2] uppercase md:text-[13rem] md:leading-none">18 hours <span className="text-[#ff3b30]">in a pot</span></h2>
        {/* one block per hour; the broth turns from clear to milk-white */}
        <div className="mt-12 hidden grid-cols-[repeat(18,1fr)] gap-1.5 md:grid" aria-hidden>
          {Array.from({ length: 18 }, (_, h) => (
            <div key={h} className="relative h-40 overflow-clip border border-white/25">
              <span className="fx-fill-y absolute inset-0 origin-bottom" style={{ background: `color-mix(in oklab, #7a2f16, #fff4dc ${Math.round((h / 17) * 100)}%)` }} />
              <span className={`absolute bottom-2 left-2 font-space-grotesk text-xs font-bold ${h > 6 ? "text-[#141418]" : "text-white"}`}>{h + 1}</span>
            </div>
          ))}
        </div>
        <ol className="mt-10 grid gap-8 md:mt-0 md:grid-cols-[repeat(18,1fr)] md:gap-1.5">
          {steps.map(([t, d, h], i) => (
            <li key={t} className={`border-l-2 border-[#ff3b30] pl-4 md:row-start-1 md:pt-8 ${["md:[grid-column:1/3]", "md:[grid-column:3/8]", "md:[grid-column:12/16]", "md:[grid-column:16/19]"][i]}`} data-hour={h}>
              <p className="font-space-grotesk text-3xl font-bold text-[#ff6a61] tabular-nums md:text-2xl">{t}</p>
              <p className="mt-2 max-w-[15rem] font-space-grotesk text-[#f2f2f2]/90 md:text-sm">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Counter() {
  return (
    <section id="counter" className="bg-[#0b0b0d] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-six-caps text-7xl tracking-wider text-[#f2f2f2] uppercase md:text-8xl">Hold a <span className="text-[#ff3b30]">stool</span></h2>
          <p className="mt-4 max-w-sm font-space-grotesk text-[#f2f2f2]/60">Twelve seats, one counter, the chefs right in front of you. Choose a time and pick your stools — we hold them for 10 minutes past your slot.</p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden border border-white/10">
            <Photo photo={p.cta} sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="border border-white/10 bg-[#121215] p-6 md:p-10">
          <CounterSeats />
        </Reveal>
      </div>
    </section>
  );
}

function Toppings() {
  const t = [
    ["Ajitama egg", "₹90"],
    ["Chashu (2 slices)", "₹180"],
    ["Menma bamboo", "₹70"],
    ["Extra noodles", "₹110"],
    ["Black garlic oil", "₹60"],
    ["Nori sheets", "₹50"],
  ];
  return (
    <section id="toppings" className="bg-[#0b0b0d] px-5 py-24 font-space-grotesk text-[#f2f2f2] md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-six-caps text-7xl tracking-wider uppercase md:text-8xl">
          Add <span className="text-[#ff3b30]">more</span>
        </h2>
        <div className="mt-10 grid gap-x-12 sm:grid-cols-2">
          {t.map(([n, p], i) => (
            <Reveal key={n} variant="left" delay={i * 0.05} className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/15 py-4">
              <span className="text-lg">{n}</span>
              <span className="font-bold text-[#ff3b30]">{p}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Etiquette() {
  const e = [
    ["啜る", "Slurp", "It cools the noodles and opens up the broth. Loud is polite here."],
    ["早く", "Eat fast", "Ramen is best in the first five minutes before the noodles soften."],
    ["替玉", "Kaedama", "Finished your noodles but not the broth? Order a refill for ₹110."],
    ["完飲", "Drink the broth", "Eighteen hours went into it. Leaving it is a small heartbreak."],
  ];
  return (
    <section id="etiquette" className="overflow-hidden bg-[#141418] py-24 font-space-grotesk text-[#f2f2f2]">
      <h2 className="px-5 text-center font-six-caps text-8xl tracking-wider uppercase md:text-[11rem] md:leading-none">Counter rules</h2>
      {/* wooden menu tags on the wall */}
      <div className="relative mx-auto mt-14 max-w-6xl px-5">
        <div className="absolute inset-x-0 top-0 h-3 bg-[linear-gradient(#a9764a,#4b2f19)]" aria-hidden />
        <ol className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-8">
          {e.map(([jp, t, d], i) => (
            <li key={t} className="fx-sway pt-10" style={vars({ "--fx-deg": `${1.2 + i * 0.3}deg`, "--fx-t": `${4 + (i % 3) * 0.6}s`, "--fx-o": "50% 0%" })}>
              <div className="relative h-full rounded-sm bg-[repeating-linear-gradient(94deg,#e0b27a_0_9px,#d5a368_9px_11px,#e6bb86_11px_24px)] px-4 pt-8 pb-7 text-center text-[#1d120a] shadow-[0_20px_30px_#0009] md:px-6">
                <span className="absolute -top-10 left-1/2 h-12 w-px bg-[#e0b27a]" aria-hidden />
                <span className="mx-auto block text-5xl leading-none font-black [writing-mode:vertical-rl] md:text-7xl" lang="ja" aria-hidden>{jp}</span>
                <h3 className="mt-6 border-t-2 border-[#1d120a] pt-4 text-lg font-bold uppercase md:text-2xl">{t}</h3>
                <p className="mt-2 text-sm">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Late() {
  return (
    <section id="late" className="bg-[#ff3b30] px-5 py-16 font-space-grotesk text-[#0b0b0d] md:px-10">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <h2 className="font-six-caps text-7xl tracking-wider uppercase md:text-8xl">Open till 2 a.m.</h2>
        <p className="max-w-md text-lg font-medium">Thursday to Saturday, the kitchen stays on for late-night bowls, highballs and a vinyl set at the counter.</p>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#ff3b30]/40 bg-[#0b0b0d] px-5 py-10 font-space-grotesk text-xs tracking-[0.2em] text-[#f2f2f2]/50 uppercase md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row md:items-center">
        <p className="font-six-caps text-4xl tracking-widest text-[#ff3b30] normal-case">麹 KŌJI</p>
        <p>Kamala Mills, Lower Parel, Mumbai · 7pm – midnight, till 2am Thu – Sat</p>
        <a href="tel:+912249712233" className="hover:text-[#ff3b30]">+91 22 4971 2233</a>
      </div>
    </footer>
  );
}

export default function Restaurant04() {
  return (
    <div className="bg-[#0b0b0d]">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Bowls />
        <Broth />
        <Toppings />
        <Etiquette />
        <Late />
        <Counter />
      </main>
      <Footer />
    </div>
  );
}
