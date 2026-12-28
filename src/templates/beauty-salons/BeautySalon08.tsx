import Link from "next/link";
import { ArrowRight, Droplet, ShieldCheck, Sparkle, Timer } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import { sitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
/* Nail Society — "Candy Gallery": peach & cobalt colour blocks, swatch pricing, masonry gallery. */

export const p = getPhotos("beauty-salon-08");
export const to = sitePaths("beauty-salon-08");
const chips = ["bg-[#ffb4a2]", "bg-[#2747d8] text-white", "bg-[#ffd166]", "bg-[#1a1a1a] text-white"];

export const info: SiteInfo = {
  business: "Nail Society",
  legalName: "Nail Society Studio LLP",
  industry: "beauty-salons",
  address: "80 Feet Road, 6th Block, Koramangala, Bengaluru 560095",
  city: "Bengaluru",
  phone: "+91 90081 23456",
  email: "sets@nailsociety.in",
  hours: [["Monday – Wednesday", "11:00 – 20:00"], ["Thursday", "11:00 – 22:00"], ["Friday – Sunday", "10:00 – 21:00"]],
  updated: "1 December 2026",
  deposit: "Hand-painted art sets are held with a ₹500 deposit, deducted from your bill. Nail Club memberships run for a minimum of 3 months.",
};

export const links = [
  { label: "Swatches", href: to.services, key: "services" },
  { label: "Studio", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Visit", href: to.contact, key: "contact" },
];

export const swatches = [
  { slug: "classic-gel-mani", name: "Classic Gel Mani", price: "₹899", time: "45 min", color: "#ffb4a2" },
  { slug: "gel-extensions", name: "Gel Extensions", price: "₹1,899", time: "90 min", color: "#2747d8" },
  { slug: "french-revival", name: "French Revival", price: "₹1,199", time: "60 min", color: "#f7ede2" },
  { slug: "chrome-aura", name: "Chrome & Aura", price: "₹1,499", time: "75 min", color: "#c0c7d6" },
  { slug: "hand-painted-art", name: "Hand-painted Art", price: "₹2,299", time: "120 min", color: "#ffd166" },
  { slug: "spa-pedicure", name: "Spa Pedicure", price: "₹1,099", time: "50 min", color: "#06d6a0" },
];

export function Header({ current = "home" }: { current?: PageKey }) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#1a1a1a] bg-[#ffe3d3] font-figtree">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href={to.home} className="font-syne text-2xl font-extrabold tracking-tight text-[#2747d8]">
          nail/society
        </Link>
        <nav aria-label="Primary" className="hidden gap-2 md:flex">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.key === current ? "page" : undefined}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition hover:-translate-y-0.5 ${chips[i]} ${l.key === current ? "ring-2 ring-[#1a1a1a] ring-offset-2 ring-offset-[#ffe3d3]" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href={`${to.contact}#book`} className="hidden items-center gap-1 text-sm font-bold text-[#1a1a1a] underline decoration-[#2747d8] decoration-2 underline-offset-4 md:inline-flex">
          Book a set <ArrowRight className="size-4" aria-hidden />
        </Link>
        <MobileMenu
          links={[{ label: "Home", href: to.home, key: "home" }, ...links].map((l) => ({ ...l, current: l.key === current }))}
          variant="drawer"
          buttonClassName="text-[#1a1a1a]"
          panelClassName="bg-[#2747d8] text-white"
          linkClassName="font-syne text-4xl font-extrabold"
        />
      </div>
    </header>
  );
}

function Hero() {
  /* Five nails, one hand. The colour chips repaint the hand (CSS :has, no script). */
  const chips = [
    ["Tangerine", "#ff6b3d"], ["Peach", "#ffb4a2"], ["Butter", "#ffd166"], ["Mint", "#06d6a0"], ["Ink", "#1a1a1a"],
  ];
  const nails = [
    { h: "h-[52%]", photo: p.tall, r: "-rotate-6" },
    { h: "h-[78%]", photo: null, r: "-rotate-3" },
    { h: "h-[96%]", photo: p.hero, r: "" },
    { h: "h-[82%]", photo: null, r: "rotate-3" },
    { h: "h-[58%]", photo: p.s.nails, r: "rotate-6" },
  ];
  return (
    <section
      id="top"
      className="relative overflow-clip bg-[#2747d8] font-figtree text-white [--polish:#ff6b3d] has-[#polish-1:checked]:[--polish:#ffb4a2] has-[#polish-2:checked]:[--polish:#ffd166] has-[#polish-3:checked]:[--polish:#06d6a0] has-[#polish-4:checked]:[--polish:#1a1a1a]"
    >
      <div className="mx-auto max-w-[1500px] px-5 pt-10 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm font-semibold">
          <p>● Koramangala, Bengaluru — open late Thursdays</p>
          <fieldset className="flex items-center gap-2">
            <legend className="sr-only">Try a polish colour</legend>
            <span className="mr-1" aria-hidden>Try a polish</span>
            {chips.map(([n, c], i) => (
              <label key={n} className="cursor-pointer">
                <input type="radio" name="polish" id={`polish-${i}`} defaultChecked={i === 0} className="peer sr-only" />
                <span className="block size-8 rounded-full border-2 border-white/60 transition peer-checked:scale-125 peer-checked:border-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4" style={{ background: c }} />
                <span className="sr-only">{n}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <h1 className="mt-10 font-syne text-[clamp(2.2rem,7.2vw,7.8rem)] leading-[0.86] font-extrabold tracking-[-0.05em]">
          Tiny canvases.
          <span className="block text-[var(--polish)] transition-colors duration-500 md:text-right">Big statements.</span>
        </h1>
        <div className="mt-8 grid items-end gap-10 md:grid-cols-[1fr_1.5fr]">
          <div className="pb-6 md:pb-16">
            <p className="max-w-sm text-lg text-white/90">A nail studio for art lovers: hand-painted sets, structured gel and the cleanest tools in the city.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#book" className="rounded-full bg-white px-6 py-3.5 font-bold text-[#1a1a1a] transition hover:-translate-y-1">Book a set</a>
              <a href="#swatches" className="rounded-full border-2 border-white px-6 py-3.5 font-bold transition hover:bg-white hover:text-[#2747d8]">See prices</a>
            </div>
          </div>
          <div className="flex h-[44vh] min-h-[320px] items-end justify-center gap-2 md:h-[56vh] md:gap-4" aria-hidden>
            {nails.map((n, i) => (
              <div key={i} className={`flex-1 origin-bottom ${n.h} ${n.r}`}>
                <Reveal variant="up" delay={0.1 + i * 0.08} className="h-full">
                  <div className="relative h-full overflow-hidden rounded-t-[999px] bg-[var(--polish)] ring-[3px] ring-white/90 transition-colors duration-500">
                    {n.photo && <Photo photo={n.photo} alt="" priority={i === 2} sizes="(min-width:768px) 170px, 20vw" frameClassName="absolute inset-0" />}
                    <span className="absolute top-[10%] left-[18%] h-[46%] w-[12%] rounded-full bg-white/55 blur-[2px]" />
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Swatches() {
  const light = ["#ffb4a2", "#f7ede2", "#c0c7d6", "#ffd166", "#06d6a0"];
  return (
    <section id="swatches" className="overflow-clip bg-[#fff8f3] font-figtree">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 pt-24 pb-12">
        <h2 className="font-syne text-5xl font-extrabold tracking-tight text-[#1a1a1a] md:text-7xl">Swatch menu</h2>
        <p className="max-w-xs text-[#1a1a1a]/70">Every set includes cuticle care, shaping and a hand massage.</p>
      </div>
      {/* a giant paint-chip fan deck */}
      <ul className="fx-panels flex-col md:h-[540px] md:flex-row" style={vars({ "--fx-open": 3 })}>
        {swatches.map((s) => (
          <li key={s.name} className={`relative min-h-[104px] overflow-hidden ${light.includes(s.color) ? "text-[#1a1a1a]" : "text-white"}`} style={{ background: s.color }}>
            <span className="fx-shut absolute bottom-8 left-1/2 hidden -translate-x-1/2 rotate-180 font-syne text-2xl font-extrabold whitespace-nowrap [writing-mode:vertical-rl] md:block" aria-hidden>{s.name}</span>
            <Link href={to.service(s.slug)} className="fx-open flex h-full flex-row items-center justify-between gap-4 p-5 md:absolute md:inset-0 md:w-[24rem] md:flex-col md:items-start md:p-8">
              <span className="flex items-center gap-1.5 text-sm font-semibold max-md:order-2">
                <Timer className="size-4" aria-hidden /> {s.time}
              </span>
              <span className="max-md:flex-1">
                <span className="block font-syne text-2xl leading-none font-extrabold md:text-5xl">{s.name}</span>
                <span className="mt-2 block text-lg font-bold md:mt-5 md:text-3xl">{s.price}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Shapes() {
  const shape = (name: string, radius: string, text: string) => (
    <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
      <div className="mx-auto flex items-end gap-3" aria-hidden>
        {[0.8, 1, 0.9, 0.75].map((s, i) => (
          <span key={i} className="block w-12 bg-[#ffb4a2] ring-2 ring-[#1a1a1a]" style={{ height: `${s * 120}px`, borderRadius: radius }} />
        ))}
      </div>
      <div>
        <h3 className="font-syne text-3xl font-bold text-white">{name}</h3>
        <p className="mt-3 max-w-md font-figtree text-white/80">{text}</p>
      </div>
    </div>
  );
  return (
    <section id="shapes" className="bg-[#1a1a1a] px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 font-syne text-5xl font-extrabold tracking-tight text-[#ffb4a2] md:text-6xl">Pick your shape</h2>
        <Tabs
          tabs={[
            { label: "Almond", content: shape("Almond", "999px 999px 12px 12px", "Soft, elongating and the most forgiving shape for everyday wear. Our most requested.") },
            { label: "Square", content: shape("Square", "6px 6px 12px 12px", "Clean, graphic and strong — ideal for short nails and minimalist art.") },
            { label: "Coffin", content: shape("Coffin", "30% 30% 12px 12px", "A tapered shape with a flat tip. The canvas for chrome, ombré and gems.") },
            { label: "Stiletto", content: shape("Stiletto", "50% 50% 12px 12px / 90% 90% 12px 12px", "Dramatic and pointed, built with structured gel for strength.") },
          ]}
          listClassName="mb-12"
          tabClassName="rounded-full border-2 border-white/30 px-6 py-2.5 font-figtree font-semibold text-white"
          activeClassName="border-[#ffb4a2] text-[#1a1a1a]"
          indicatorClassName="rounded-full bg-[#ffb4a2]"
        />
      </div>
    </section>
  );
}

function Gallery() {
  const items = [...p.gallery, p.s.nails, p.about];
  return (
    <section id="gallery" className="bg-[#ffe3d3] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 font-syne text-5xl font-extrabold tracking-tight text-[#2747d8] md:text-7xl">Fresh sets</h2>
        <div className="columns-2 gap-4 md:columns-4 [&>*]:mb-4">
          {items.map((g, i) => (
            <Reveal key={g.id || i} variant="up" delay={(i % 4) * 0.08} className="break-inside-avoid">
              <Photo
                photo={g}
                sizes="(min-width:768px) 25vw, 50vw"
                frameClassName={`rounded-3xl border-2 border-[#1a1a1a] ${["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[3/5]"][i % 4]}`}
                className="transition duration-700 hover:scale-110"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hygiene() {
  const items = [
    { icon: ShieldCheck, t: "Hospital-grade autoclave", d: "Every metal tool sterilised and sealed per guest.", c: "#ffb4a2", tx: "text-[#1a1a1a]", x: "100%", r: "-7deg" },
    { icon: Droplet, t: "No-soak, no-bowl", d: "Waterless manicures — gentler on skin, zero shared water.", c: "#2747d8", tx: "text-white", x: "0%", r: "2deg" },
    { icon: Sparkle, t: "Single-use files & buffers", d: "Yours to take home, never reused.", c: "#ffd166", tx: "text-[#1a1a1a]", x: "-100%", r: "6deg" },
  ];
  return (
    <section id="hygiene" className="overflow-clip bg-[#fff8f3] px-5 py-28 font-figtree">
      <h2 className="mx-auto max-w-4xl text-center font-syne text-4xl leading-[0.95] font-extrabold tracking-tight md:text-7xl">Clean enough for surgeons.</h2>
      {/* polish bottles */}
      <div className="fx-deal mx-auto mt-20 grid max-w-5xl gap-14 md:grid-cols-3 md:gap-6">
        {items.map((it) => (
          <div key={it.t} style={vars({ "--x": it.x, "--r": it.r })}>
            <div className="mx-auto h-24 w-20 rounded-t-2xl bg-[linear-gradient(90deg,#000,#555_35%,#111)]" aria-hidden />
            <div className={`relative min-h-[260px] overflow-hidden rounded-[2.5rem] p-8 shadow-[0_30px_60px_-24px_rgb(0_0_0/.4)] ${it.tx}`} style={{ background: it.c }}>
              <span className="absolute top-6 bottom-6 left-3 w-2 rounded-full bg-white/50" aria-hidden />
              <it.icon className="size-9" aria-hidden />
              <h3 className="mt-6 font-syne text-2xl leading-tight font-bold">{it.t}</h3>
              <p className="mt-3 opacity-90">{it.d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#2747d8] px-5 py-24 font-figtree text-white">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-syne text-5xl font-extrabold tracking-tight md:text-6xl">Book a set</h2>
          <p className="mt-4 max-w-sm text-white/80">Bring reference pictures — or let our artists freestyle. Inspiration sessions are free with any set.</p>
          <Photo photo={p.cta} sizes="40vw" frameClassName="mt-8 aspect-[4/3] rounded-3xl border-2 border-white" />
        </div>
        <ContactForm
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "set", label: "Set", type: "select", options: swatches.map((s) => s.name), required: true, half: true },
            { name: "shape", label: "Shape", type: "select", options: ["Almond", "Square", "Coffin", "Stiletto", "Undecided"], half: true },
            { name: "idea", label: "Your idea", type: "textarea", rows: 3, placeholder: "Colours, art, inspo links…" },
          ]}
          labelClassName="font-semibold"
          inputClassName="rounded-2xl border-2 border-white bg-white/10 px-4 py-3 text-white placeholder:text-white/60"
          buttonClassName="rounded-full bg-[#ffb4a2] px-8 py-4 font-bold text-[#1a1a1a] hover:bg-white"
          submitLabel="Request my set"
          successTitle="We got your idea 💅"
          successMessage="An artist will DM you a confirmation and a quick mood board."
        />
      </div>
    </section>
  );
}

function NailClub() {
  const plans = [
    { n: "Mini", pr: "₹1,499", per: "/month", f: ["1 gel manicure", "Free cuticle care", "10% off nail art"], bg: "bg-[#ffe3d3]", fg: "text-[#1a1a1a]" },
    { n: "Classic", pr: "₹2,699", per: "/month", f: ["2 gel sets (hands or feet)", "1 simple art upgrade", "Priority weekend slots"], bg: "bg-[#2747d8]", fg: "text-white" },
    { n: "Icon", pr: "₹4,499", per: "/month", f: ["Unlimited refills", "Monthly custom art", "Bring-a-friend pass"], bg: "bg-[#ffd166]", fg: "text-[#1a1a1a]" },
  ];
  return (
    <section id="club" className="bg-[#fff8f3] px-5 py-24 font-figtree">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 font-syne text-5xl font-extrabold tracking-tight text-[#1a1a1a] md:text-7xl">Nail Club</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((pl, i) => (
            <Reveal key={pl.n} delay={i * 0.08} className={`${pl.bg} ${pl.fg} flex flex-col rounded-[2rem] p-8`}>
              <h3 className="font-syne text-3xl font-extrabold">{pl.n}</h3>
              <p className="mt-6 font-syne text-5xl font-extrabold">
                {pl.pr}
                <span className="font-figtree text-base font-normal opacity-70">{pl.per}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-2">
                {pl.f.map((x) => (
                  <li key={x} className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-current" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
              <a href="#book" className="mt-8 rounded-full border-2 border-current px-6 py-3 text-center font-bold transition hover:opacity-80">
                Join {pl.n}
              </a>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#1a1a1a]/60">Cancel anytime after 3 months. Unused sessions roll over once.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="font-figtree">
      <div className="grid md:grid-cols-3">
        <div className="bg-[#ffb4a2] p-10">
          <p className="text-xs font-bold uppercase">Visit</p>
          <p className="mt-3">80 Feet Road, 6th Block,<br />Koramangala, Bengaluru 560095</p>
        </div>
        <div className="bg-[#ffd166] p-10">
          <p className="text-xs font-bold uppercase">Hours</p>
          <p className="mt-3">Mon–Wed 11–8 · Thu 11–10<br />Fri–Sun 10–9</p>
          <nav aria-label="Footer" className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="underline-offset-4 hover:underline">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="bg-[#1a1a1a] p-10 text-white">
          <p className="text-xs font-bold uppercase">Say hi</p>
          <a href="tel:+919008123456" className="mt-3 block hover:text-[#ffb4a2]">+91 90081 23456</a>
          <a href="mailto:sets@nailsociety.in" className="block hover:text-[#ffb4a2]">sets@nailsociety.in</a>
        </div>
      </div>
      <div className="overflow-hidden bg-[#ffe3d3] px-5 pt-10">
        <p aria-hidden className="font-syne text-[10.5vw] leading-[0.85] font-extrabold tracking-tighter whitespace-nowrap text-[#2747d8]">
          nail/society
        </p>
        <p className="flex flex-wrap gap-x-5 gap-y-2 py-6 text-xs text-[#1a1a1a]/70">
          <span>© 2026 Nail Society Studio</span>
          <Link href={to.privacy} className="hover:text-[#2747d8]">Privacy policy</Link>
          <Link href={to.terms} className="hover:text-[#2747d8]">Terms &amp; conditions</Link>
        </p>
      </div>
    </footer>
  );
}

export default function BeautySalon08() {
  return (
    <div className="bg-[#ffe3d3]">
      <Header />
      <main>
        <Hero />
        <Swatches />
        <Shapes />
        <Gallery />
        <Hygiene />
        <NailClub />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
