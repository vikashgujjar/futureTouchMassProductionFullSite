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
import { faq, info, links, meats, p, sauces, services, stops, to, type Service } from "./data";

/*
 * Smoke Street BBQ, the website: "The Red Truck & the Smoke Ring". The landing page is yellow-and-black stickers;
 * the website is charcoal, butcher paper and smoke. The home page hero is the red truck pulling up: its wheels spin
 * to a stop, the hatch swings open on a chalk menu and smoke curls from the chimney. A brisket slice shows its bark
 * and pink smoke ring; the 14-hour pit log draws itself as you scroll, stall and all; a stop picker (radio inputs, no
 * script) parks the truck at the day's location; sauces stand in squeeze bottles; and combos come on butcher paper.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const display = "font-bebas";
const hand = "font-caveat";
const small = "text-[11px] font-bold tracking-[0.24em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Pit pieces ───────────────────────── */

/** Smoke curling up. */
function Smoke({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute ${className}`}>
      {[0, 1, 2].map((i) => <span key={i} className="ss-puff absolute bottom-0 left-0 size-10 rounded-full bg-[#d8d2c8]/70 blur-[2px]" style={d(i * 0.9)} />)}
    </span>
  );
}

/** The red truck pulls up and opens its hatch. */
function Truck() {
  return (
    <div className="relative mx-auto aspect-[16/11] w-full max-w-[620px]" role="img" aria-label="A red food truck pulls up, its wheels stop, the serving hatch swings open on a chalk menu of brisket, pulled pork, burgers and burnt ends, and smoke curls from its chimney">
      <div className="absolute inset-x-[2%] bottom-[6%] h-[3%] rounded-full bg-[#161311]/25 blur-sm" />
      <div className="ss-drive absolute inset-x-[4%] bottom-[8%] top-[10%]">
        <Smoke className="top-[-2%] left-[14%]" />
        <span className="absolute top-[4%] left-[14%] h-[12%] w-[4%] rounded-t-[3px] bg-[#2a2420]" />
        <div className="absolute top-[14%] bottom-[18%] left-0 w-[74%] rounded-[14px_14px_8px_8px] bg-[#c62828] shadow-[inset_0_-14px_0_rgb(0_0_0/0.15)]">
          <div className="absolute top-[14%] right-[8%] left-[8%] h-[46%] overflow-clip rounded-[6px] bg-[#1f1b18] p-[4%]">
            <p className={`${display} text-[clamp(0.9rem,2.6vw,1.6rem)] leading-none text-[#e0a100]`}>Today off the pit</p>
            <ul className={`${hand} mt-1 columns-2 text-[clamp(0.8rem,2.1vw,1.25rem)] leading-tight text-[#f5efe6]`}>{meats.slice(0, 6).map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
          <div className="ss-hatch absolute top-[8%] right-[6%] left-[6%] h-[10%] origin-top rounded-[4px] bg-[#e0a100] [background:repeating-linear-gradient(90deg,#e0a100_0_16px,#f5efe6_16px_32px)]" />
          <p className={`${display} absolute bottom-[8%] left-[8%] text-[clamp(1rem,3vw,1.9rem)] leading-none tracking-wide text-[#f5efe6]`}>Smoke Street · BBQ</p>
        </div>
        <div className="absolute top-[30%] right-0 bottom-[18%] w-[25%] rounded-[8px_40px_8px_8px] bg-[#a91f1f]">
          <span className="absolute top-[12%] right-[14%] left-[10%] h-[34%] rounded-[4px_28px_4px_4px] bg-[#9fc3d6]/80" />
        </div>
        {[16, 82].map((x) => (
          <span key={x} className="absolute bottom-[4%] grid aspect-square w-[15%] -translate-x-1/2 place-items-center rounded-full bg-[#161311]" style={{ left: `${x}%` }}>
            <span className="ss-wheel block size-[50%] rounded-full border-[3px] border-dashed border-[#a8a29a] bg-[#5a534c]" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** A brisket slice: bark, smoke ring, meat. */
function SmokeRing() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-[460px]" role="img" aria-label="A slice of brisket in cross-section: a black peppery bark on the outside, a pink smoke ring under it, and juicy meat in the middle">
      <div className="sv-up absolute inset-0 rounded-[48%_52%_44%_56%/56%_46%_54%_44%] bg-[#231a15] p-[5%] shadow-[0_40px_50px_-30px_rgb(0_0_0/0.7)]">
        <div className="size-full rounded-[inherit] bg-[#d9566a] p-[5%]">
          <div className="size-full rounded-[inherit] bg-[repeating-linear-gradient(20deg,#8a4a32_0_6px,#9c5a3e_6px_12px)]" />
        </div>
      </div>
      <ul className={`${hand} absolute -right-2 bottom-[-10%] space-y-1 text-right text-2xl leading-none text-[#161311] md:-right-10`}>
        <li><span className="mr-2 inline-block size-3 rounded-full bg-[#231a15]" />bark</li>
        <li><span className="mr-2 inline-block size-3 rounded-full bg-[#d9566a]" />smoke ring</li>
        <li><span className="mr-2 inline-block size-3 rounded-full bg-[#9c5a3e]" />14 hours of patience</li>
      </ul>
    </div>
  );
}

/** The 14-hour pit log. */
function PitLog() {
  const x = (h: number) => 50 + h * 38;
  const y = (t: number) => 240 - t * 1.8;
  return (
    <div className="rounded-[24px] bg-[#fbf6ec] p-5 shadow-[0_30px_40px_-30px_rgb(0_0_0/0.6)] md:p-8" role="img" aria-label="Pit log for one brisket: the pit holds at about 110 °C for 14 hours while the meat climbs, stalls around 70 °C for a few hours, then finishes at about 95 °C">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className={`${display} text-3xl`}>Pit log · Brisket #312</p>
        <p className={`${hand} text-2xl text-[#d9480f]`}>Big Bertha · hickory + tamarind</p>
      </div>
      <svg viewBox="0 0 600 260" className="mt-4 w-full" aria-hidden>
        {[0, 2, 4, 6, 8, 10, 12, 14].map((h) => <g key={h}><line x1={x(h)} x2={x(h)} y1="20" y2="240" stroke="#161311" strokeOpacity=".08" /><text x={x(h)} y="256" textAnchor="middle" className="fill-[#161311]/50 text-[11px]">{h}h</text></g>)}
        {[25, 70, 95, 110].map((t) => <text key={t} x="40" y={y(t) + 4} textAnchor="end" className="fill-[#161311]/50 text-[11px]">{t}°</text>)}
        <rect x={x(5)} y={y(76)} width={x(8.5) - x(5)} height={y(64) - y(76)} fill="#e0a100" fillOpacity=".2" rx="6" />
        <text x={(x(5) + x(8.5)) / 2} y={y(78)} textAnchor="middle" className="fill-[#a77700] text-[12px] font-bold">the stall</text>
        <path className="ss-log" pathLength={1} d={`M${x(0)} ${y(30)} C${x(0.5)} ${y(115)} ${x(1)} ${y(108)} ${x(2)} ${y(111)} S${x(8)} ${y(108)} ${x(10)} ${y(111)} S${x(13)} ${y(109)} ${x(14)} ${y(110)}`} fill="none" stroke="#d9480f" strokeWidth="4" strokeLinecap="round" />
        <path className="ss-log" pathLength={1} d={`M${x(0)} ${y(5)} C${x(2)} ${y(40)} ${x(4)} ${y(62)} ${x(5)} ${y(68)} S${x(7.5)} ${y(70)} ${x(8.5)} ${y(72)} S${x(12)} ${y(90)} ${x(14)} ${y(95)}`} fill="none" stroke="#161311" strokeWidth="4" strokeLinecap="round" style={d(0.3)} />
      </svg>
      <p className="mt-2 flex flex-wrap gap-5 text-sm font-semibold"><span className="flex items-center gap-2"><span className="h-1 w-6 rounded-full bg-[#d9480f]" />Pit, ~110 °C</span><span className="flex items-center gap-2"><span className="h-1 w-6 rounded-full bg-[#161311]" />Brisket, to ~95 °C</span></p>
    </div>
  );
}

/* Literal Tailwind maps for the stop picker. */
const stopOn = [
  "group-has-[#ss-mon:checked]:bg-[#d9480f] group-has-[#ss-mon:checked]:text-white group-has-[#ss-mon:focus-visible]:ring-4",
  "group-has-[#ss-thu:checked]:bg-[#d9480f] group-has-[#ss-thu:checked]:text-white group-has-[#ss-thu:focus-visible]:ring-4",
  "group-has-[#ss-sat:checked]:bg-[#d9480f] group-has-[#ss-sat:checked]:text-white group-has-[#ss-sat:focus-visible]:ring-4",
];
const stopTruck = [
  "opacity-0 group-has-[#ss-mon:checked]:opacity-100 group-has-[#ss-mon:checked]:-translate-y-1",
  "opacity-0 group-has-[#ss-thu:checked]:opacity-100 group-has-[#ss-thu:checked]:-translate-y-1",
  "opacity-0 group-has-[#ss-sat:checked]:opacity-100 group-has-[#ss-sat:checked]:-translate-y-1",
];
const stopShow = ["hidden group-has-[#ss-mon:checked]:block", "hidden group-has-[#ss-thu:checked]:block", "hidden group-has-[#ss-sat:checked]:block"];

/** Where's the truck: pick the days and the truck parks at that stop. */
function Stops() {
  return (
    <div className="group rounded-[28px] bg-[#161311] p-6 text-[#f5efe6] md:p-10">
      <fieldset className="flex flex-wrap gap-3">
        <legend className="sr-only">Choose days</legend>
        {stops.map(([id, days], i) => (
          <div key={id}>
            <input type="radio" name="ss-stop" id={`ss-${id}`} defaultChecked={i === 0} className="sr-only" />
            <label htmlFor={`ss-${id}`} className={`${display} block cursor-pointer rounded-full border-2 border-[#f5efe6]/30 px-6 py-2 text-2xl tracking-wide ring-[#e0a100] transition hover:border-[#f5efe6] ${stopOn[i]}`}>{days}</label>
          </div>
        ))}
      </fieldset>
      <div className="relative mt-10 h-28" aria-hidden>
        <div className="absolute inset-x-0 top-1/2 h-10 -translate-y-1/2 rounded-full bg-[#2a2420]"><span className="absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#e0a100_0_18px,transparent_18px_34px)]" /></div>
        {stops.map(([id], i) => (
          <div key={id} className="absolute top-0 flex -translate-x-1/2 flex-col items-center" style={{ left: `${16 + i * 34}%` }}>
            <span className={`grid h-10 w-16 place-items-center rounded-[6px] bg-[#c62828] text-[10px] font-bold transition duration-500 ${stopTruck[i]}`}>TRUCK</span>
            <span className="mt-1 size-4 rounded-full border-4 border-[#e0a100] bg-[#161311]" />
          </div>
        ))}
      </div>
      <div aria-live="polite">
        {stops.map(([id, days, place, hrs], i) => (
          <div key={id} className={stopShow[i]}>
            <p className={`${display} text-[clamp(2rem,5vw,3.4rem)] leading-none`}>{place}</p>
            <p className="mt-2 text-[#f5efe6]/70">{days} · {hrs}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Sauces in squeeze bottles. */
function Sauces() {
  return (
    <ul className="sv-kids grid grid-cols-2 gap-6 md:grid-cols-4">
      {sauces.map(([n, x, c]) => (
        <li key={n} className="text-center">
          <div className="mx-auto flex w-24 flex-col items-center" aria-hidden>
            <span className="h-6 w-2.5 rounded-t-full bg-[#2a2420]" />
            <span className="h-4 w-10 rounded-t-[6px] bg-[#2a2420]" />
            <span className="relative h-36 w-full rounded-[18px_18px_26px_26px] shadow-[inset_-10px_0_0_rgb(0_0_0/0.15),inset_8px_0_0_rgb(255_255_255/0.2)]" style={{ background: c }}>
              <span className="absolute inset-x-3 top-1/2 -translate-y-1/2 rounded-[4px] bg-[#f5efe6] py-2 text-[10px] font-bold text-[#161311] uppercase">Smoke St.</span>
            </span>
          </div>
          <p className={`${display} mt-4 text-3xl`}>{n}</p>
          <p className="text-sm text-[#161311]/65">{x}</p>
        </li>
      ))}
    </ul>
  );
}

/** A service on butcher paper. */
function Paper({ s, i }: { s: Service; i: number }) {
  return (
    <Link href={to.service(s.slug)} className={`ss-paper group relative flex h-full flex-col p-4 shadow-[0_24px_34px_-24px_rgb(0_0_0/0.7)] transition hover:-translate-y-1 hover:rotate-0 ${["-rotate-1", "rotate-1", "-rotate-[0.6deg]"][i % 3]}`}>
      <div className="relative overflow-clip"><Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" /></div>
      <span className={`${display} absolute top-1 right-2 grid size-20 rotate-12 place-items-center rounded-full bg-[#e0a100] text-center text-lg leading-none text-[#161311] shadow-md`}>{s.tag.split(" ").slice(0, 2).join(" ")}</span>
      <div className="flex flex-1 flex-col pt-5">
        <p className={`${display} text-4xl leading-none`}>{s.name}</p>
        <p className="mt-2 leading-relaxed text-[#161311]/75">{s.line}</p>
        <p className="mt-auto flex items-center gap-2 pt-4 font-bold text-[#d9480f]">Dig in <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></p>
      </div>
    </Link>
  );
}

function Papers({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <Paper key={s.slug} s={s} i={services.indexOf(s)} />)}</div>;
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Smoke Street BBQ, home">
      <span aria-hidden className="relative grid size-11 place-items-center rounded-full bg-[#d9480f]"><svg viewBox="0 0 24 24" className="size-6"><path d="M12 2c2 4-2 5 0 9 1-2 3-2 3-4 3 3 3 9-3 13-6-4-6-10-3-13 0 2 2 2 3 4-2-4 2-5 0-9Z" fill="#f5efe6" /></svg></span>
      <span className={`${display} text-[30px] leading-none tracking-wide ${light ? "text-[#f5efe6]" : ""}`}>Smoke Street</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(22_19_17/calc(0.86+var(--sh)*0.12))] text-[#f5efe6] backdrop-blur-xl">
        <div className={`${wrap} flex h-[74px] items-center justify-between gap-4`}>
          <Logo light />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`${display} text-2xl tracking-wide transition ${l.key === active ? "text-[#e0a100]" : "text-[#f5efe6]/75 hover:text-[#f5efe6]"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#order`} aria-current={active === "contact" ? "page" : undefined} className={`${display} hidden items-center gap-2 rounded-full bg-[#d9480f] px-5 py-2.5 text-xl tracking-wide text-white transition hover:bg-[#e0a100] hover:text-[#161311] sm:inline-flex`}>Order ahead</Link>
            <Menu
              id="ss-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<svg viewBox="0 0 24 24" className="size-6" aria-hidden><path d="M12 2c2 4-2 5 0 9 1-2 3-2 3-4 3 3 3 9-3 13-6-4-6-10-3-13 0 2 2 2 3 4-2-4 2-5 0-9Z" fill="#e0a100" /></svg>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full border-2 border-[#f5efe6]/30"
              panelClassName="bg-[#161311] p-6 text-[#f5efe6]"
              top={<Logo light />}
              closeClassName="rounded-full bg-[#d9480f] px-5 py-3 text-sm font-bold text-white"
              linkClassName="block border-b border-[#f5efe6]/15 py-3 font-bebas text-5xl tracking-wide transition hover:text-[#e0a100]"
              currentClassName="text-[#e0a100]"
              bottom={<a href={tel} className="block rounded-full bg-[#d9480f] py-4 text-center font-bold text-white">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
      <div aria-hidden className="h-1.5 bg-[repeating-linear-gradient(90deg,#e0a100_0_24px,#161311_24px_48px)]" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#161311] text-[#f5efe6]">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} mt-8 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.95] tracking-wide`}>Low and slow.<br /><span className="text-[#d9480f]">Fourteen hours of it.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#e0a100]`}>Find the truck</p>
          <dl className="mt-4 space-y-2 text-sm">{info.hours.map(([k, v]) => <div key={k}><dt className="text-[#f5efe6]/55">{k}</dt><dd className="text-[#f5efe6]/85">{v}</dd></div>)}</dl>
          <a href={tel} className="mt-4 block text-[#f5efe6]/80 hover:text-[#e0a100]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f5efe6]/80 hover:text-[#e0a100]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#e0a100]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f5efe6]/75 transition hover:text-[#e0a100]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#f5efe6]/12 py-6 text-xs text-[#f5efe6]/50`}>© 2026 {info.legalName} · Hyderabad</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#d9480f] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${hand} text-3xl ${light ? "text-[#e0a100]" : "text-[#d9480f]"}`}>{kicker}</p>
      <h2 className={`${display} mt-1 text-[clamp(3rem,7vw,5.6rem)] leading-[0.92] tracking-wide ${light ? "text-[#f5efe6]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${hand} text-3xl text-[#d9480f]`}>{kicker}</p>
          <h1 className={`ld-blur ${display} mt-1 text-[clamp(3.6rem,9vw,7.6rem)] leading-[0.9] tracking-wide break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-6 max-w-xl text-lg leading-relaxed text-[#161311]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="ss-paper rotate-2 p-3 shadow-[0_40px_60px_-35px_rgb(0_0_0/0.8)]">
              <Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" />
            </div>
            <Smoke className="-top-4 left-10" />
          </div>
        )}
      </div>
    </section>
  );
}

function Order({ preset }: { preset?: string }) {
  return (
    <section id="order" className="scroll-mt-24 bg-[#d9480f] py-20 text-white md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Order ahead or book the truck" light>Hungry crowd? We got you.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/90">Pre-order a combo for pickup at the hatch, or bring Big Bertha to your office party, sangeet or society event (40 – 400 guests).</p>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="ss-paper p-6 text-[#161311] md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "for", label: "I want", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                { name: "date", label: "Date", type: "date", half: true },
                { name: "details", label: "Combos, guest count, location", type: "textarea", rows: 3 },
              ]}
              submitLabel="Send it"
              successTitle="Got it."
              successMessage="We'll call you back within 30 minutes."
              labelClassName="text-[11px] font-bold tracking-[0.18em] uppercase text-[#161311]/60"
              inputClassName="mt-1 w-full rounded-[10px] border-2 border-[#161311] bg-white/70 px-4 py-3 outline-none transition focus:bg-white focus:shadow-[4px_4px_0_#d9480f]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#161311] px-6 py-4 font-bebas text-2xl tracking-wide text-[#f5efe6] transition hover:bg-[#d9480f]"
              successClassName="p-8 text-center [&_h3]:font-bebas [&_h3]:text-6xl [&_h3]:text-[#d9480f]"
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
      itemClassName="rounded-[14px] border-2 border-[#161311] bg-[#fbf6ec]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-bold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#161311]/75"
      icon={<span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#161311] text-xl text-[#e0a100] transition duration-300 group-open:rotate-45">+</span>}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className={`ld-fade ${hand} text-3xl text-[#d9480f]`}>Jubilee Hills · HITEC City · Gachibowli</p>
            <h1 className={`ld-blur ${display} mt-2 text-[clamp(4rem,10vw,8.4rem)] leading-[0.86] tracking-wide`} style={d(0.08)}>The truck <br /><span className="text-[#d9480f]">just pulled up.</span></h1>
            <p className="ld-up mt-6 max-w-md text-lg leading-relaxed text-[#161311]/75" style={d(0.2)}>Brisket smoked for 14 hours over hickory and tamarind, served from a red truck and a tiny counter, all over Hyderabad.</p>
            <div className="ld-up mt-8 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={to.service("combos")} className={`${display} inline-flex items-center gap-2 rounded-full bg-[#161311] px-7 py-3.5 text-2xl tracking-wide text-[#f5efe6] transition hover:bg-[#d9480f]`}>Grab a combo <ArrowRight className="size-5" aria-hidden /></Link>
              <Link href={to.service("the-truck")} className={`${display} inline-flex items-center gap-2 rounded-full border-2 border-[#161311] px-7 py-3.5 text-2xl tracking-wide transition hover:bg-[#161311] hover:text-[#f5efe6]`}>Where&apos;s the truck?</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-7" style={d(0.1)}><Truck /></div>
        </div>
      </section>

      <section className="bg-[#161311] py-20 text-[#f5efe6] md:py-28">
        <div className={wrap}>
          <Heading kicker="Where's the truck?" light>Same route, every week.</Heading>
          <div className="sv-up mt-12"><Stops /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Off the pit">Five ways to eat.</Heading>
          <div className="mt-14"><Papers /></div>
        </div>
      </section>

      <section className="bg-[#ece2d2] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-16 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Inside the pit">The pink ring means it&apos;s real.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#161311]/75">Fourteen hours of hickory and tamarind smoke leave a black, peppery bark and a pink smoke ring just under it. You can&apos;t fake either.</p>
          </div>
          <div className="lg:col-span-7"><SmokeRing /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The sauce wall" center>Four bottles. Choose wisely.</Heading>
          <div className="mt-14"><Sauces /></div>
        </div>
      </section>

      <Order />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Inside the pit" title={<>Meet <span className="text-[#d9480f]">Big Bertha.</span></>} intro="Our 1,000-gallon offset smoker was welded in Secunderabad from an old propane tank. She runs around the clock on hickory and tamarind wood, and everything we serve from the truck and the counter has spent hours inside her." photo={p.gallery[0]} />
      <section className="bg-[#ece2d2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Fourteen hours, logged">One brisket, start to finish.</Heading>
          <div className="sv-up mt-12"><PitLog /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-16 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="The proof">Bark and smoke ring.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#161311]/75">Black pepper and salt go on the night before. By morning the bark has set and the smoke ring has crept in.</p>
          </div>
          <div className="lg:col-span-7"><SmokeRing /></div>
        </div>
      </section>
      <section className="bg-[#161311] py-20 text-[#f5efe6] md:py-28">
        <div className={wrap}>
          <Heading kicker="Off the pit" light>What comes out.</Heading>
          <ul className="sv-kids mt-12 flex flex-wrap gap-3">{meats.map((m) => <li key={m} className={`${display} rounded-full border-2 border-[#f5efe6]/25 px-6 py-2 text-3xl tracking-wide`}>{m}</li>)}</ul>
        </div>
      </section>
      <Order />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Combos & catering" title={<>Five ways <span className="text-[#d9480f]">to eat.</span></>} intro="Combo deals all day, the truck on its weekly route, truck catering for 40 to 400, bulk office orders, and the 2 kg challenge." />
      <section className={`${wrap} pb-24`}><Papers /></section>
      <section className="bg-[#161311] py-20 text-[#f5efe6] md:py-28">
        <div className={wrap}>
          <Heading kicker="Where's the truck?" light>Same route, every week.</Heading>
          <div className="sv-up mt-12"><Stops /></div>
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
          <Link href={`${to.contact}#order`} className={`${display} inline-flex items-center gap-2 rounded-full bg-[#d9480f] px-7 py-3.5 text-2xl tracking-wide text-white transition hover:bg-[#161311]`}>Order ahead <ArrowRight className="size-5" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#ece2d2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The numbers" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="ss-paper p-6"><dt className={`${small} text-[#d9480f]`}>{k}</dt><dd className={`${display} mt-3 text-3xl leading-none tracking-wide`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      {s.slug === "the-truck" || s.slug === "truck-catering" ? (
        <section className="bg-[#161311] py-20 text-[#f5efe6] md:py-28">
          <div className={wrap}>
            <Heading kicker="Where's the truck?" light>Same route, every week.</Heading>
            <div className="sv-up mt-12"><Stops /></div>
          </div>
        </section>
      ) : (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="Fourteen hours, logged">Why it tastes like this.</Heading>
            <div className="sv-up mt-12"><PitLog /></div>
          </div>
        </section>
      )}
      <section className="bg-[#ece2d2] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="People ask">Questions.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`ss-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Also off the pit">More.</Heading>
          <div className="mt-14"><Papers list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Order preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Order ahead" title={<>Call it in. <span className="text-[#d9480f]">Pick it up.</span></>} intro="Pre-order for pickup at the truck's hatch, book the truck for an event, or ask about office orders. We call back within 30 minutes." />
      <section className="bg-[#161311] py-20 text-[#f5efe6] md:py-24">
        <div className={wrap}><Stops /></div>
      </section>
      <section className={`${wrap} py-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="ss-paper p-7"><p className={`${small} text-[#d9480f]`}>Counter</p><p className={`${display} mt-3 text-3xl leading-none tracking-wide`}>{info.address}</p></div>
          <div className="rounded-[4px] bg-[#d9480f] p-7 text-white"><p className={`${small} text-white/80`}>Phone & email</p><a href={tel} className={`${display} mt-3 block text-4xl tracking-wide`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-white/90">{info.email}</a></div>
          <div className="ss-paper p-7"><p className={`${small} text-[#d9480f]`}>The truck</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#161311]/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Order />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Good questions" title={<>Before you <span className="text-[#d9480f]">get sticky.</span></>} intro="About the truck's route, the smoke, vegetarian food, pork and catering." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><p className={`${hand} text-3xl text-[#d9480f]`}>#{gi + 1}</p><h2 className={`sv-up ${display} text-6xl leading-none tracking-wide`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`ss-faq-${gi}`} items={items} /></div>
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
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles orders, catering bookings and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="ss-paper p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[10px] bg-[#161311]/6 p-5",
              tocTitle: `${small} text-[#d9480f]`,
              tocLink: "text-sm text-[#161311]/75 hover:text-[#d9480f]",
              section: "border-t-2 border-dashed border-[#161311]/20 py-8 first:border-0 first:pt-0",
              h2: "font-bebas text-4xl tracking-wide",
              num: "mr-3 text-[#d9480f]",
              p: "mt-4 leading-relaxed text-[#161311]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#161311]/80 before:mt-2 before:size-2.5 before:shrink-0 before:rounded-full before:bg-[#d9480f] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#d9480f]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms & <span className="text-[#d9480f]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
