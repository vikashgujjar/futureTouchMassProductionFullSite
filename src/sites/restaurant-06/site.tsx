import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, houseBowl, info, layers, links, p, proteins, route, services, to, type Service } from "./data";

/*
 * Green Bowl Kitchen, the website: "Layer by Layer". The landing page is a rainbow of orbiting vegetables; the
 * website is a glass jar. On the home page the layers of a bowl drop into a tall jar one at a time, each labelled; a
 * protein picker (radio inputs, no script) swaps the jar's protein layer and rewrites a nutrition label; the 24 hours
 * from a Nashik farm to your bowl are a road that draws itself as you scroll; meal plans are a week planner that
 * fills in dinners when you pick ten bowls; and the three kitchens sit on a map with their 6 km delivery rings.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const display = "font-unbounded";
const small = "text-[11px] font-bold tracking-[0.22em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/* ───────────────────────── Kitchen pieces ───────────────────────── */

/** A leaf. */
function Leaf({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden><path d="M4 36C4 16 16 4 36 4 36 24 24 36 4 36Z" fill="#2e9e49" /><path d="M6 34 30 10" stroke="#bfe5b4" strokeWidth="2" /></svg>;
}

/* Each layer with its bottom offset, in % of the jar. */
const stack = layers.map(([n, c, h], i) => ({ n, c, h, b: layers.slice(0, i).reduce((a, l) => a + parseFloat(l[2]), 0) }));

/** The hero jar: the bowl's layers drop in one at a time, labelled. */
function Jar() {
  return (
    <div className="relative mx-auto w-full max-w-[460px]" role="img" aria-label="A tall glass jar being filled layer by layer: yoghurt dressing, brown rice, spinach and kale, protein, then sweet potato and corn">
      <div className="relative mx-auto aspect-[3/4] w-[62%]">
        <span className="absolute -top-[4%] left-[6%] right-[6%] h-[7%] rounded-[10px] bg-[#14301c]" />
        <div className="absolute inset-0 overflow-clip rounded-[24px_24px_44px_44px] border-[5px] border-[#14301c]/80 bg-white/40">
          {stack.map(({ n, c, h, b }, i) => <span key={n} className="gb-drop absolute inset-x-0 rounded-t-[40%_12px]" style={{ bottom: `${b}%`, height: h, background: c, ...d(0.3 + i * 0.35) }} />)}
          <span className="absolute inset-y-[6%] left-[10%] w-[8%] rounded-full bg-white/50" />
        </div>
        <Leaf className="gb-leaf absolute -top-[14%] right-[18%] w-[22%]" style={d(2.2)} />
      </div>
      <ul className="absolute inset-y-0 right-0 hidden w-[36%] sm:block">
        {stack.map(({ n, h, b }, i) => (
          <li key={n} className="ld-fade absolute right-0 left-0 flex items-center gap-2 text-[12px] font-semibold" style={{ bottom: `${b + parseFloat(h) / 2}%`, ...d(0.6 + i * 0.35) }}>
            <span aria-hidden className="h-px w-6 shrink-0 bg-[#14301c]/40" /><span className="leading-tight">{n}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Literal Tailwind maps for the protein picker. */
const pick = [
  "group-has-[#gb-paneer:checked]:bg-[#14301c] group-has-[#gb-paneer:checked]:text-white group-has-[#gb-paneer:focus-visible]:ring-4",
  "group-has-[#gb-chicken:checked]:bg-[#14301c] group-has-[#gb-chicken:checked]:text-white group-has-[#gb-chicken:focus-visible]:ring-4",
  "group-has-[#gb-tofu:checked]:bg-[#14301c] group-has-[#gb-tofu:checked]:text-white group-has-[#gb-tofu:focus-visible]:ring-4",
  "group-has-[#gb-falafel:checked]:bg-[#14301c] group-has-[#gb-falafel:checked]:text-white group-has-[#gb-falafel:focus-visible]:ring-4",
];
const only = [
  "hidden group-has-[#gb-paneer:checked]:block",
  "hidden group-has-[#gb-chicken:checked]:block",
  "hidden group-has-[#gb-tofu:checked]:block",
  "hidden group-has-[#gb-falafel:checked]:block",
];

/** Protein picker and its nutrition label. */
function Builder() {
  return (
    <div className="group grid gap-8 rounded-[32px] bg-white p-6 shadow-[0_30px_60px_-40px_rgb(20_48_28/0.6)] md:grid-cols-2 md:p-10">
      <fieldset>
        <legend className={`${small} text-[#2e9e49]`}>House bowl · choose a protein</legend>
        <p className="mt-3 text-[#14301c]/70">Brown rice, spinach and kale, sweet potato, charred corn and mint-coriander yoghurt.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {proteins.map(([id, n, , , price, c], i) => (
            <div key={id}>
              <input type="radio" name="gb-protein" id={`gb-${id}`} defaultChecked={i === 0} className="sr-only" />
              <label htmlFor={`gb-${id}`} className={`flex h-full cursor-pointer flex-col gap-2 rounded-[18px] bg-[#f1f6ea] p-4 ring-[#f7c948] transition hover:-translate-y-0.5 ${pick[i]}`}>
                <span aria-hidden className="size-7 rounded-full border-2 border-white" style={{ background: c }} />
                <span className="leading-tight font-bold">{n}</span>
                <span className="text-sm opacity-70">+{rupee(price)}</span>
              </label>
            </div>
          ))}
        </div>
      </fieldset>
      <div className="rounded-[18px] border-[3px] border-[#14301c] p-5" aria-live="polite">
        <p className={`${display} border-b-[6px] border-[#14301c] pb-2 text-2xl font-bold`}>Nutrition facts</p>
        {proteins.map(([id, n, kcal, prot, price], i) => (
          <div key={id} className={only[i]}>
            <p className="border-b border-[#14301c]/30 py-2 text-sm">House bowl with {n.toLowerCase()}</p>
            <div className="flex items-end justify-between border-b-[3px] border-[#14301c] py-2"><span className="font-bold">Calories</span><span className={`${display} text-4xl font-bold`}>{houseBowl.kcal + kcal}</span></div>
            <div className="flex justify-between border-b border-[#14301c]/30 py-2"><span className="font-bold">Protein</span><span className="font-bold">{houseBowl.protein + prot} g</span></div>
            <div className="mt-2 h-3 overflow-clip rounded-full bg-[#f1f6ea]"><span className="gb-bar block h-full rounded-full bg-[#2e9e49]" style={{ width: `${((houseBowl.protein + prot) / 50) * 100}%` }} /></div>
            <div className="mt-4 flex items-end justify-between"><span className={`${small} text-[#14301c]/60`}>Your bowl</span><span className={`${display} text-3xl font-bold text-[#2e9e49]`}>{rupee(houseBowl.price + price)}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Farm to bowl: a road that draws itself, with four stops. */
function Road() {
  return (
    <div>
      <svg viewBox="0 0 1000 160" className="w-full" aria-hidden>
        <path d="M20 120 C180 20 300 150 480 80 S800 10 980 70" fill="none" stroke="#14301c" strokeOpacity=".12" strokeWidth="22" strokeLinecap="round" />
        <path className="gb-road" pathLength={1} d="M20 120 C180 20 300 150 480 80 S800 10 980 70" fill="none" stroke="#2e9e49" strokeWidth="6" strokeLinecap="round" />
        {[[20, 120], [330, 106], [660, 40], [980, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="12" fill="#f7c948" stroke="#14301c" strokeWidth="4" />)}
      </svg>
      <ol className="sv-kids mt-6 grid gap-5 md:grid-cols-4">
        {route.map(([t, h, x], i) => (
          <li key={h} className="rounded-[22px] bg-white p-6 shadow-[0_20px_30px_-26px_rgb(20_48_28/0.6)]">
            <p className={`${small} text-[#2e9e49]`}>{i === 0 ? "Day 1" : i === 1 ? "Day 1" : "Day 2"} · {t}</p>
            <p className={`${display} mt-3 text-xl font-bold`}>{h}</p>
            <p className="mt-2 leading-relaxed text-[#14301c]/70">{x}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

/** Meal-plan week planner: ten bowls fills in the dinners. */
function Planner() {
  return (
    <div className="group rounded-[32px] bg-[#14301c] p-6 text-white md:p-10">
      <fieldset className="flex flex-wrap items-center gap-3">
        <legend className="sr-only">Bowls per week</legend>
        <div>
          <input type="radio" name="gb-plan" id="gb-5" defaultChecked className="sr-only" />
          <label htmlFor="gb-5" className="block cursor-pointer rounded-full border-2 border-white/30 px-5 py-2.5 font-bold transition group-has-[#gb-5:checked]:border-[#f7c948] group-has-[#gb-5:checked]:bg-[#f7c948] group-has-[#gb-5:checked]:text-[#14301c] group-has-[#gb-5:focus-visible]:ring-4">5 bowls · ₹1,995</label>
        </div>
        <div>
          <input type="radio" name="gb-plan" id="gb-10" className="sr-only" />
          <label htmlFor="gb-10" className="block cursor-pointer rounded-full border-2 border-white/30 px-5 py-2.5 font-bold transition group-has-[#gb-10:checked]:border-[#f7c948] group-has-[#gb-10:checked]:bg-[#f7c948] group-has-[#gb-10:checked]:text-[#14301c] group-has-[#gb-10:focus-visible]:ring-4">10 bowls · ₹3,690</label>
        </div>
      </fieldset>
      <div className="mt-8 grid grid-cols-[4.5rem_repeat(5,1fr)] gap-2 text-center text-sm md:gap-3">
        <span />
        {days.map((x) => <span key={x} className={`${small} text-white/60`}>{x}</span>)}
        <span className="self-center text-left text-white/70">Lunch</span>
        {days.map((x, i) => <span key={x} className="grid aspect-square place-items-center rounded-[16px] bg-[#2e9e49]"><span aria-hidden className="size-[55%] rounded-full bg-[radial-gradient(circle_at_35%_35%,#f7c948_0_18%,#f28c28_19%_34%,#8e4585_35%_50%,#bfe5b4_51%)]" style={{ rotate: `${i * 70}deg` }} /></span>)}
        <span className="self-center text-left text-white/70">Dinner</span>
        {days.map((x) => (
          <span key={x} className="grid aspect-square place-items-center rounded-[16px] border-2 border-dashed border-white/20">
            <span aria-hidden className="size-[55%] scale-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,#e5484d_0_18%,#2e9e49_19%_40%,#f7c948_41%)] transition duration-500 group-has-[#gb-10:checked]:scale-100" />
          </span>
        ))}
      </div>
      <p className="mt-6 text-sm text-white/65">Lunch delivered by noon. Swap any bowl till 9 pm the night before; pause any week.</p>
    </div>
  );
}

/** The three kitchens with their 6 km delivery rings. */
function Kitchens() {
  const pins: [string, number, number][] = [["Hinjewadi", 24, 44], ["Baner", 56, 52], ["Aundh", 74, 64]];
  return (
    <div className="relative aspect-[16/9] overflow-clip rounded-[32px] bg-[#e5efd9]" role="img" aria-label="A map of Pune West with the Hinjewadi, Baner and Aundh kitchens, each with a 6 km delivery ring">
      <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" preserveAspectRatio="none" aria-hidden>
        <path d="M0 70 C40 60 70 80 160 50" stroke="#fff" strokeWidth="3" fill="none" />
        <path d="M30 0 C40 30 60 50 80 90" stroke="#fff" strokeWidth="2" fill="none" />
        <path d="M110 0 C100 40 130 60 120 90" stroke="#9fd0e0" strokeWidth="2.5" fill="none" />
      </svg>
      {pins.map(([n, x, y], i) => (
        <div key={n} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
          <span aria-hidden className="gb-ring absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#2e9e49]/50 bg-[#2e9e49]/10 md:size-64" style={d(i * 0.6)} />
          <span className="relative -translate-x-1/2 -translate-y-full flex flex-col items-center">
            <span className="rounded-full bg-[#14301c] px-3 py-1.5 text-xs font-bold whitespace-nowrap text-white">{n}</span>
            <span aria-hidden className="h-3 w-0.5 bg-[#14301c]" />
          </span>
        </div>
      ))}
      <p className={`${small} absolute right-4 bottom-4 rounded-full bg-white/80 px-3 py-1.5`}>6 km rings · ~25 min</p>
    </div>
  );
}

/** A service card. */
function Card({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group relative flex h-full flex-col overflow-clip rounded-[32px] bg-white p-6 shadow-[0_20px_40px_-30px_rgb(20_48_28/0.6)] transition hover:-translate-y-1">
      <span aria-hidden className="absolute -top-16 -right-16 size-44 rounded-full opacity-25 transition duration-500 group-hover:scale-125" style={{ background: s.colour }} />
      <div className="relative size-36 overflow-clip rounded-full ring-8 ring-[#fbf8ef]"><Photo photo={s.photo} sizes="144px" frameClassName="size-full" className="transition duration-700 group-hover:scale-110" /></div>
      <p className={`${small} mt-6`} style={{ color: s.colour === "#f7c948" ? "#a77d00" : s.colour }}>{s.tag}</p>
      <p className={`${display} mt-2 text-2xl leading-tight font-bold`}>{s.name}</p>
      <p className="mt-2 leading-relaxed text-[#14301c]/70">{s.line}</p>
      <p className="mt-auto flex items-center gap-2 pt-5 font-bold text-[#2e9e49]">See more <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></p>
    </Link>
  );
}

function Cards({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <Card key={s.slug} s={s} />)}</div>;
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Green Bowl Kitchen, home">
      <span aria-hidden className="relative grid size-10 place-items-end overflow-clip rounded-b-full rounded-t-[6px] bg-[#2e9e49]"><Leaf className="absolute -top-1 left-1/2 w-5 -translate-x-1/2" /><span className="h-2 w-full bg-[#f7c948]" /></span>
      <span className={`${display} text-lg leading-[1.05] font-bold ${light ? "text-white" : ""}`}>green bowl<span className="block text-[11px] font-medium tracking-[0.2em] uppercase opacity-60">kitchen</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(251_248_239/calc(0.84+var(--sh)*0.14))] shadow-[0_10px_30px_-22px_rgb(20_48_28/calc(var(--sh)*0.5))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-white p-1.5 shadow-sm lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-5 py-2 text-[15px] font-semibold transition ${l.key === active ? "bg-[#2e9e49] text-white" : "hover:bg-[#f1f6ea]"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#order`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-full bg-[#14301c] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#2e9e49] sm:inline-flex">Order now</Link>
            <Menu
              id="gb-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span aria-hidden className="flex flex-col gap-1">{["#e5484d", "#f7c948", "#2e9e49"].map((c) => <span key={c} className="block h-1.5 w-6 rounded-full" style={{ background: c }} />)}</span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-white shadow"
              panelClassName="bg-[#fbf8ef] p-6 text-[#14301c]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#14301c] px-5 py-3 text-sm font-semibold text-white"
              linkClassName="block border-b border-[#14301c]/12 py-4 font-unbounded text-3xl font-bold transition hover:text-[#2e9e49]"
              currentClassName="text-[#2e9e49]"
              bottom={<a href={tel} className="block rounded-full bg-[#2e9e49] py-4 text-center font-semibold text-white">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#14301c] text-white">
      <div aria-hidden className="flex h-2">{["#d93a40", "#e2761b", "#cf9a12", "#2e9e49", "#1f8a7a", "#3b6fc4", "#8e4585"].map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</div>
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} mt-8 text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.1] font-bold`}>Picked yesterday.<br /><span className="text-[#f7c948]">In your bowl today.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#f7c948]`}>Our kitchens</p>
          <p className="mt-4 text-white/80">Baner · Aundh · Hinjewadi, Pune</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#f7c948]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#f7c948]">{info.email}</a>
          <p className="mt-3 text-sm text-white/60">Every day, 11 am – 10 pm</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#f7c948]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#f7c948]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/12 py-6 text-xs text-white/50`}>© 2026 {info.legalName} · Made fresh in Pune</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#14301c] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, center, light }: { kicker: string; children: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`${small} ${light ? "text-[#f7c948]" : "text-[#2e9e49]"}`}>{kicker}</p>
      <h2 className={`${display} mt-4 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.06] font-bold tracking-[-0.02em] ${light ? "text-white" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#2e9e49]`}>{kicker}</p>
          <h1 className={`ld-blur ${display} mt-4 text-[clamp(2.4rem,6vw,5rem)] leading-[1.02] font-bold tracking-[-0.03em] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#14301c]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="aspect-square overflow-clip rounded-full border-[10px] border-white shadow-[0_40px_60px_-35px_rgb(20_48_28/0.7)]">
              <Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="size-full" />
            </div>
            <Leaf className="gb-leaf absolute -top-2 right-6 w-16" style={d(0.8)} />
          </div>
        )}
      </div>
    </section>
  );
}

function Order({ preset }: { preset?: string }) {
  return (
    <section id="order" className="scroll-mt-24 bg-[#2e9e49] py-20 text-white md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Order for pickup or delivery" light>Hungry? Tell us what you&apos;d like.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/85">Baner, Aundh or Hinjewadi, 11 am to 10 pm. Meal plans and office packs start from here too.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-white/25 pb-2"><dt className="text-white/75">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[32px] bg-[#fbf8ef] p-6 text-[#14301c] md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "for", label: "I'd like", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                { name: "how", label: "Pickup or delivery", type: "select", options: ["Pickup · Baner", "Pickup · Aundh", "Pickup · Hinjewadi", "Delivery"], half: true },
                { name: "address", label: "Delivery address (if delivering)", type: "text" },
                { name: "notes", label: "Your bowl, allergies or plan details", type: "textarea", rows: 3 },
              ]}
              submitLabel="Place order"
              successTitle="Order received."
              successMessage="We'll text you when it's being packed."
              labelClassName="text-[11px] font-bold tracking-[0.18em] uppercase text-[#14301c]/55"
              inputClassName="mt-1 w-full rounded-[16px] border-2 border-transparent bg-white px-4 py-3 outline-none transition focus:border-[#2e9e49]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#14301c] px-6 py-4 font-bold text-white transition hover:bg-[#8e4585]"
              successClassName="p-8 text-center [&_h3]:font-unbounded [&_h3]:text-3xl [&_h3]:font-bold [&_h3]:text-[#2e9e49]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Questions({ name, items }: { name: string; items: [string, string][] }) {
  return (
    <Faq
      name={name}
      items={items}
      className="space-y-3"
      itemClassName="rounded-[22px] bg-white"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-bold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#14301c]/75"
      icon={<span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f1f6ea] transition duration-500 group-open:rotate-[135deg] group-open:bg-[#f7c948]"><Leaf className="w-4" /></span>}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${small} text-[#2e9e49]`}>Baner · Aundh · Hinjewadi</p>
            <h1 className={`ld-blur ${display} mt-5 text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[1] font-bold tracking-[-0.03em]`} style={d(0.08)}>Layered by hand.<br /><span className="text-[#2e9e49]">Picked yesterday.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#14301c]/75" style={d(0.2)}>Build-your-own bowls with greens from our partner farms in Nashik, from ₹249, with calories and protein on every one.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#order`} className="inline-flex items-center gap-2 rounded-full bg-[#14301c] px-7 py-4 font-bold text-white transition hover:bg-[#2e9e49]">Order now <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("meal-plans")} className="inline-flex items-center gap-2 rounded-full border-2 border-[#14301c]/20 px-7 py-4 font-bold transition hover:border-[#14301c]">Weekly plans</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.1)}><Jar /></div>
        </div>
      </section>

      <section className="bg-[#f1f6ea] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Build a bowl">Pick a protein. Watch the numbers.</Heading>
          <div className="sv-up mt-12"><Builder /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Farm to bowl" center>Twenty-four hours, Nashik to Baner.</Heading>
          <div className="sv-up mt-12"><Road /></div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Heading kicker="Bowls & plans">Five ways to eat green.</Heading>
          <div className="mt-14"><Cards /></div>
        </div>
      </section>

      <section className="bg-[#f1f6ea] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Heading kicker="Weekly meal plans">Lunch sorted. Dinner too?</Heading>
            <p className="sv-up mt-6 max-w-sm text-lg leading-relaxed text-[#14301c]/75">Pick five bowls or ten, and see your week fill in.</p>
          </div>
          <div className="sv-up lg:col-span-8"><Planner /></div>
        </div>
      </section>

      <Order />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Farm to bowl" title={<>Picked yesterday, <span className="text-[#2e9e49]">in your bowl today.</span></>} intro="Green Bowl Kitchen cooks build-your-own bowls in three kitchens in Pune West. Our greens and vegetables come from partner farms around Nashik, reach us within a day of picking, and every bowl shows its calories and protein." photo={p.gallery[3]} />
      <section className="bg-[#f1f6ea] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The route" center>Twenty-four hours.</Heading>
          <div className="sv-up mt-12"><Road /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Good for you, good for the planet" center>Three numbers we watch.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 md:grid-cols-3">
            {[["12", "partner farms within 200 km"], ["100%", "compostable packaging"], ["25 min", "average delivery in Pune West"]].map(([v, k], i) => (
              <div key={k} className="rounded-[32px] p-8 text-center" style={{ background: ["#bfe5b4", "#ffe99a", "#ffd9a8"][i] }}><dd className={`${display} text-6xl font-bold`}>{v}</dd><dt className="mt-3 font-semibold">{k}</dt></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Heading kicker="Our kitchens">Three kitchens, 6 km each.</Heading>
          <div className="sv-up mt-12"><Kitchens /></div>
        </div>
      </section>
      <Order />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Bowls & plans" title={<>Five ways <span className="text-[#2e9e49]">to eat green.</span></>} intro="Build your own bowl, order a signature, plan your week, feed the office, and collect or get it delivered across Pune West." />
      <section className={`${wrap} pb-24`}><Cards /></section>
      <section className="bg-[#f1f6ea] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Build a bowl">Pick a protein. Watch the numbers.</Heading>
          <div className="sv-up mt-12"><Builder /></div>
        </div>
      </section>
      <Order />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.tag} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-8" style={d(0.3)}>
          <Link href={`${to.contact}#order`} className="inline-flex items-center gap-2 rounded-full bg-[#14301c] px-7 py-4 font-bold text-white transition hover:bg-[#2e9e49]">Order now <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#f1f6ea] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="At a glance" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="rounded-[26px] bg-white p-6"><dt className={`${small} text-[#2e9e49]`}>{k}</dt><dd className={`${display} mt-3 text-xl leading-tight font-bold`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          {s.slug === "meal-plans" ? (
            <><Heading kicker="Your week">See your week fill in.</Heading><div className="sv-up mt-12"><Planner /></div></>
          ) : s.slug === "pickup-and-delivery" || s.slug === "office-pack" ? (
            <><Heading kicker="Our kitchens">Three kitchens, 6 km each.</Heading><div className="sv-up mt-12"><Kitchens /></div></>
          ) : (
            <><Heading kicker="Build a bowl">Pick a protein. Watch the numbers.</Heading><div className="sv-up mt-12"><Builder /></div></>
          )}
        </div>
      </section>
      <section className="bg-[#f1f6ea] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="People ask">Questions.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`gb-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Also from our kitchens">More bowls.</Heading>
          <div className="mt-14"><Cards list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Order preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Order" title={<>Three kitchens <span className="text-[#2e9e49]">in Pune West.</span></>} intro="Collect from Baner, Aundh or Hinjewadi, or get delivery within 6 km of any of them. Every day, 11 am to 10 pm." />
      <section className={`${wrap} pb-16`}><div className="sv-up"><Kitchens /></div></section>
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[26px] bg-white p-7"><p className={`${small} text-[#2e9e49]`}>Main kitchen</p><p className={`${display} mt-3 text-xl leading-tight font-bold`}>{info.address}</p></div>
          <div className="rounded-[26px] bg-[#14301c] p-7 text-white"><p className={`${small} text-[#f7c948]`}>Phone & email</p><a href={tel} className={`${display} mt-3 block text-2xl font-bold`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-white/85">{info.email}</a></div>
          <div className="rounded-[26px] bg-white p-7"><p className={`${small} text-[#2e9e49]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#14301c]/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Order />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Good questions" title={<>Before you <span className="text-[#2e9e49]">dig in.</span></>} intro="About delivery, allergens, nutrition and pausing your plan." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><span aria-hidden className="block size-12 rounded-full" style={{ background: ["#bfe5b4", "#ffe99a", "#ffd9a8"][gi] }} /><h2 className={`sv-up ${display} mt-3 text-3xl font-bold`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`gb-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Order />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles orders, meal plans, allergies and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[32px] bg-white p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[24px] bg-[#f1f6ea] p-5",
              tocTitle: `${small} text-[#2e9e49]`,
              tocLink: "text-sm text-[#14301c]/75 hover:text-[#2e9e49]",
              section: "border-t border-[#14301c]/10 py-8 first:border-0 first:pt-0",
              h2: "font-unbounded text-2xl font-bold",
              num: "mr-3 text-[#2e9e49]",
              p: "mt-4 leading-relaxed text-[#14301c]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#14301c]/80 before:mt-2 before:size-2.5 before:shrink-0 before:rounded-full before:bg-[#f28c28] before:content-['']",
            }}
          />
        </div>
      </section>
    </Page>
  );
}

const site: SiteModule = {
  pages: {
    home: Home,
    about: About,
    services: Services,
    service: ServiceDetail,
    contact: Contact,
    faq: FaqPage,
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#2e9e49]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms & <span className="text-[#2e9e49]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
