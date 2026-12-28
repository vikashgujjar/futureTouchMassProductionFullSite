import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Phone, Plus, Radio } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { board, closed, crew, faq, info, links, p, prices, priorities, services, to, zones, type Service } from "./data";

/*
 * DrainPro, the website: "Drain-Cam". The landing page is a service ticket; the website is the view from the crew's
 * inspection camera: phosphor-green HUD over a dark screen, a distance counter that runs, a blinking BLOCKAGE box,
 * P1–P3 priority alerts, a radar of response zones, a dispatch board and inspection logs with timestamps.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const hud = "font-plex-mono text-[11px] tracking-[0.14em] uppercase";
const green = "text-[#b6ff3b]";
const tel = `tel:+91${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const pc: Record<string, string> = { P1: "#ff3b30", P2: "#ffb020", P3: "#b6ff3b" };

/* ───────────────────────── HUD ───────────────────────── */

function Brackets({ color = "#b6ff3b" }: { color?: string }) {
  const c = "absolute size-6 border-[3px]";
  return (
    <span aria-hidden className="pointer-events-none absolute inset-3" style={{ color }}>
      <span className={`${c} top-0 left-0 border-r-0 border-b-0`} style={{ borderColor: color }} />
      <span className={`${c} top-0 right-0 border-b-0 border-l-0`} style={{ borderColor: color }} />
      <span className={`${c} bottom-0 left-0 border-t-0 border-r-0`} style={{ borderColor: color }} />
      <span className={`${c} right-0 bottom-0 border-t-0 border-l-0`} style={{ borderColor: color }} />
    </span>
  );
}

/** The inspection-camera viewport: photo under a scanline HUD with a running distance counter and a blockage box. */
function CamView({ photo, label = "DP-CAM 02", priority, box = true }: { photo: Service["photo"]; label?: string; priority?: boolean; box?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-[20px] border border-[#b6ff3b]/30 bg-black">
      <Photo photo={photo} priority={priority} sizes="(min-width:1024px) 45vw, 95vw" frameClassName="aspect-[4/3]" className="opacity-75 grayscale contrast-125" />
      <span aria-hidden className="absolute inset-0 bg-[#b6ff3b] mix-blend-multiply opacity-60" />
      <span aria-hidden className="dp-scan absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.35)_0_2px,transparent_2px_4px)]" />
      <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(0_0_0/0.85))]" />
      <Brackets />
      <div aria-hidden className={`absolute top-5 left-6 flex items-center gap-2 ${hud} text-white`}><span className="dp-blink size-2.5 rounded-full bg-[#ff3b30]" /> REC · {label}</div>
      <div aria-hidden className={`absolute top-5 right-6 ${hud} ${green}`}>TILT −3° · 1080p</div>
      <div aria-hidden className={`absolute bottom-5 left-6 ${hud} ${green}`}>DIST <span className="dp-dist" /> m</div>
      <div aria-hidden className={`absolute right-6 bottom-5 ${hud} ${green}`}>Ø 110 mm · PVC</div>
      <span aria-hidden className="absolute top-1/2 left-1/2 size-10 -translate-1/2">
        <span className="absolute top-1/2 left-0 h-px w-full bg-[#b6ff3b]" /><span className="absolute top-0 left-1/2 h-full w-px bg-[#b6ff3b]" />
      </span>
      {box && (
        <span aria-hidden className="dp-blink-slow absolute top-[30%] left-[58%] h-[28%] w-[26%] border-2 border-[#ff3b30]">
          <span className={`absolute -top-6 left-0 bg-[#ff3b30] px-1.5 py-0.5 ${hud} !text-[9px] whitespace-nowrap text-white`}>Blockage detected</span>
        </span>
      )}
    </div>
  );
}

function Title({ code, children, className = "" }: { code: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${hud} ${green}`}>&gt; {code}</p>
      <h2 className="sv-up mt-3 font-chakra text-4xl leading-[1] font-bold tracking-tight uppercase md:text-6xl">{children}</h2>
    </div>
  );
}

function PBadge({ p: pr }: { p: string }) {
  return <span className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-plex-mono text-[11px] font-medium text-black`} style={{ background: pc[pr] }}>{pr}</span>;
}

function ServiceCard({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group block rounded-[20px] border border-white/10 bg-[#111611] p-3 transition hover:border-[#b6ff3b]/60">
      <div className="relative overflow-hidden rounded-[14px]">
        <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, 90vw" frameClassName="aspect-[16/10]" className="opacity-80 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0" />
        <span aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.25)_0_2px,transparent_2px_4px)]" />
        <span className="absolute top-3 left-3"><PBadge p={s.priority} /></span>
        <span className={`absolute top-3 right-3 rounded bg-black/70 px-2 py-0.5 ${hud} !text-[10px] ${green}`}>{s.code}</span>
      </div>
      <div className="p-3 pt-5">
        <h3 className="font-chakra text-2xl font-bold uppercase">{s.name}</h3>
        <p className="mt-2 text-sm text-white/60">{s.line}</p>
        <div className={`mt-5 flex items-center justify-between border-t border-white/10 pt-4 ${hud}`}>
          <span><span className="text-white/40">Price </span><span className="text-base text-white">{s.price}</span></span>
          <span><span className="text-white/40">ETA </span><span className={green}>{s.eta}</span></span>
        </div>
      </div>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="DrainPro, home">
      <span className="relative grid size-10 place-items-center rounded-full border-2 border-[#b6ff3b]">
        <span className="size-4 rounded-full border-2 border-[#b6ff3b]" />
        <span className="dp-blink absolute top-0.5 right-0.5 size-2 rounded-full bg-[#ff3b30]" />
      </span>
      <span className="font-chakra text-2xl font-bold tracking-tight uppercase">Drain<span className={green}>Pro</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh border-b border-[#b6ff3b]/20 bg-[rgb(10_13_10/calc(0.7+var(--sh)*0.27))] backdrop-blur-md">
      <div className={`${wrap} flex h-[70px] items-center justify-between gap-6`}>
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`px-3 py-2 ${hud} transition ${l.key === active ? `${green}` : "text-white/60 hover:text-white"}`}>
              [{l.key === active ? "■" : " "}] {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={tel} className="hidden items-center gap-2 rounded bg-[#ff3b30] px-4 py-2.5 font-chakra font-bold tracking-wide text-white uppercase transition hover:bg-[#b6ff3b] hover:text-black sm:inline-flex">
            <Radio className="size-4" aria-hidden /> Dispatch {info.phone}
          </a>
          <Menu
            id="dp-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Radio className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-11 place-items-center rounded border border-[#b6ff3b]/50 text-[#b6ff3b]"
            panelClassName="bg-[#0a0d0a] p-6 text-white"
            top={<Logo />}
            closeClassName={`rounded border border-white/30 px-3 py-2 ${hud}`}
            linkClassName="block border-b border-white/10 py-4 font-chakra text-4xl font-bold uppercase transition hover:text-[#b6ff3b]"
            currentClassName="text-[#b6ff3b]"
            bottom={<a href={tel} className="block rounded bg-[#ff3b30] py-4 text-center font-chakra text-xl font-bold uppercase">Call {info.phone}</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#b6ff3b]/20">
      <div className={`${wrap} grid gap-px bg-white/10 md:grid-cols-4`}>
        {[["Dispatch 24/7", info.phone, tel], ["Email", info.email, `mailto:${info.email}`], ["Depot", info.address, ""], ["Since", "2017 · 24 vans", ""]].map(([k, v, href]) => (
          <div key={k} className="bg-[#0a0d0a] py-8 md:px-6">
            <p className={`${hud} ${green}`}>{k}</p>
            {href ? <a href={href} className="mt-2 block font-chakra text-xl font-bold break-words hover:text-[#b6ff3b]">{v}</a> : <p className="mt-2 font-chakra text-xl font-bold">{v}</p>}
          </div>
        ))}
      </div>
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-6 border-t border-white/10 py-8`}>
        <Logo />
        <nav aria-label="Footer">
          <ul className={`flex flex-wrap gap-x-5 gap-y-2 ${hud}`}>
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/60 hover:text-[#b6ff3b]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <p className={`${hud} !text-[10px] text-white/40`}>© 2026 {info.legalName}</p>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#b6ff3b] focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip bg-[radial-gradient(ellipse_at_top,rgb(182_255_59/0.07),transparent_55%)]">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ code, title, intro, photo, side }: { code: string; title: ReactNode; intro: string; photo?: Service["photo"]; side?: ReactNode }) {
  const aside = side ?? (photo && <CamView photo={photo} priority box={false} />);
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-12 ${aside ? "lg:grid-cols-12" : ""}`}>
        <div className={aside ? "lg:col-span-6" : "max-w-5xl"}>
          <p className={`ld-fade ${hud} ${green}`}>&gt; {code}<span className="dp-blink">_</span></p>
          <h1 className="ld-blur mt-5 font-chakra text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.92] font-bold tracking-tight uppercase" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-white/65" style={d(0.2)}>{intro}</p>
        </div>
        {aside && <div className="ld-scale lg:col-span-6" style={d(0.15)}>{aside}</div>}
      </div>
    </section>
  );
}

function Priorities() {
  return (
    <section className="py-20">
      <div className={wrap}>
        <Title code="priority.levels">Every call gets a code.</Title>
        <div className="mt-10 space-y-3">
          {priorities.map(([code, t, eta, c], i) => (
            <div key={code} className="sv-up grid items-center gap-4 rounded-[16px] border bg-[#111611] p-5 sm:grid-cols-[6rem_1fr_auto]" style={{ ...d(i * 0.08), borderColor: `${c}55` }}>
              <span className="font-chakra text-5xl font-bold" style={{ color: c }}>{code}</span>
              <span className="text-lg">{t}</span>
              <span className={`${hud} !text-sm`} style={{ color: c }}>Response · {eta}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PriceList() {
  return (
    <section className="py-20">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Title code="price.list --fixed">No hourly rates.</Title>
          <p className="sv-fade mt-5 text-white/60">The price on the list is the price you pay. If the job turns out bigger, we quote before doing more.</p>
        </div>
        <div className="sv-up overflow-hidden rounded-[20px] border border-white/10 bg-[#111611] lg:col-span-8">
          <table className="w-full text-left">
            <caption className="sr-only">DrainPro fixed prices</caption>
            <tbody>
              {prices.map(([t, v, n]) => (
                <tr key={t} className="border-b border-dashed border-white/10 last:border-0">
                  <th scope="row" className="p-5 font-medium">{t}<span className={`mt-1 block ${hud} !text-[10px] text-white/40`}>{n}</span></th>
                  <td className={`p-5 text-right font-chakra text-3xl font-bold ${green}`}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Board() {
  const tone: Record<string, string> = { Resolved: "#b6ff3b", "On site": "#ffb020", "En route": "#4fc3ff", Scheduled: "#ffffff" };
  return (
    <section className="py-20">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Title code="dispatch.board --live">Every ticket, tracked.</Title>
          <p className="sv-fade mt-5 text-white/60">From call to completion you get an SMS at each stage, and photos of the finished job.</p>
        </div>
        <div className="sv-up overflow-x-auto rounded-[20px] border border-white/10 bg-[#111611] p-2 lg:col-span-8">
          <table className="w-full min-w-[560px] text-left">
            <caption className="sr-only">Sample dispatch board</caption>
            <thead><tr className={`border-b border-white/15 ${hud} !text-[10px] text-white/40`}>{["Ticket", "Area", "Job", "Status", "Time"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-normal">{h}</th>)}</tr></thead>
            <tbody>
              {board.map(([t, a, j, s, m]) => (
                <tr key={t} className="border-b border-white/5 last:border-0">
                  <td className={`px-4 py-4 font-plex-mono text-sm ${green}`}>{t}</td>
                  <td className="px-4 py-4">{a}</td>
                  <td className="px-4 py-4 text-white/70">{j}</td>
                  <td className="px-4 py-4"><span className={`inline-flex items-center gap-2 ${hud} !text-[10px]`} style={{ color: tone[s] }}><span className="size-2 rounded-full" style={{ background: tone[s] }} />{s}</span></td>
                  <td className="px-4 py-4 font-plex-mono text-sm text-white/60">{m}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Radar() {
  return (
    <section className="py-20">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <div aria-hidden className="relative mx-auto aspect-square w-full max-w-md rounded-full border border-[#b6ff3b]/30 bg-[radial-gradient(circle,transparent_32%,rgb(182_255_59/0.12)_33%,transparent_34%,transparent_65%,rgb(182_255_59/0.12)_66%,transparent_67%)]">
          <span className="dp-sweep absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_75%,rgb(182_255_59/0.45))]" />
          <span className="absolute top-1/2 left-0 h-px w-full bg-[#b6ff3b]/20" /><span className="absolute top-0 left-1/2 h-full w-px bg-[#b6ff3b]/20" />
          {[["16%", "64%"], ["46%", "36%"], ["74%", "56%"], ["24%", "18%"]].map(([t, l], i) => (
            <span key={i} className="absolute size-3 rounded-full bg-[#ff3b30]" style={{ top: t, left: l }}><span className="dp-ping absolute inset-0 rounded-full border-2 border-[#ff3b30]" style={d(i * 0.5)} /></span>
          ))}
          <span className="absolute top-1/2 left-1/2 size-4 -translate-1/2 rounded-full bg-[#b6ff3b]" />
        </div>
        <div>
          <Title code="zones --kolkata">24 vans, four zones.</Title>
          <ul className="mt-8 space-y-3">
            {zones.map(([z, eta, vans], i) => (
              <li key={z} className="sv-up flex items-center justify-between gap-4 rounded-[14px] border border-white/10 bg-[#111611] p-4" style={d(i * 0.06)}>
                <span className="font-medium">{z}</span>
                <span className={`shrink-0 text-right ${hud}`}><span className={`block !text-sm ${green}`}>{eta}</span><span className="text-white/40">{vans}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Crew() {
  return (
    <section className="py-20">
      <div className={wrap}>
        <Title code="crew --on-shift">The crews.</Title>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {crew.map((m, i) => (
            <figure key={m.id} className="sv-up rounded-[20px] border border-white/10 bg-[#111611] p-3" style={d(i * 0.08)}>
              <div className="relative overflow-hidden rounded-[14px]">
                <Photo photo={p.team[i]} alt={`Portrait of ${m.n}`} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/3]" className="grayscale" />
                <span aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.25)_0_2px,transparent_2px_4px)]" />
                <span className={`absolute top-3 left-3 rounded bg-black/70 px-2 py-0.5 ${hud} !text-[10px] ${green}`}>{m.id}</span>
              </div>
              <figcaption className="p-3 pt-4"><p className="font-chakra text-2xl font-bold uppercase">{m.n}</p><p className="text-sm text-white/55">{m.r}</p></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closed() {
  return (
    <section className="py-20">
      <div className={wrap}>
        <Title code="tickets --status=closed">Spiked &amp; closed.</Title>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {closed.map(([t, job, q, who], i) => (
            <figure key={t} className="sv-up rounded-[20px] border border-white/10 bg-[#111611] p-6" style={d(i * 0.08)}>
              <div className={`flex items-center justify-between ${hud}`}><span className={green}>{t}</span><span className="rounded bg-[#b6ff3b] px-2 py-0.5 text-black">Closed</span></div>
              <p className="mt-4 text-sm text-white/50">{job}</p>
              <blockquote className="mt-3 font-chakra text-xl leading-snug font-semibold">“{q}”</blockquote>
              <figcaption className={`mt-5 ${hud} !text-[10px] text-white/45`}>{who}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ticket({ preset }: { preset?: string }) {
  return (
    <section id="ticket" className="py-20">
      <div className={wrap}>
        <div className="grid overflow-hidden rounded-[24px] border border-[#b6ff3b]/30 lg:grid-cols-12">
          <div className="relative bg-[#ff3b30] p-8 text-white md:p-12 lg:col-span-5">
            <p className={`${hud} text-white/80`}>Avg. response 4 min</p>
            <h2 className="mt-4 font-chakra text-5xl leading-[0.95] font-bold uppercase md:text-6xl">Raise a ticket.</h2>
            <p className="mt-5 max-w-sm text-white/85">Dispatch calls you back in under five minutes with your crew&apos;s ETA. For sewage backflow, call now.</p>
            <a href={tel} className="mt-8 inline-flex items-center gap-2 rounded bg-black px-5 py-3 font-chakra text-xl font-bold uppercase"><Phone className="size-5" aria-hidden /> {info.phone}</a>
          </div>
          <div className="bg-[#111611] p-8 md:p-12 lg:col-span-7">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "priority", label: "Priority", type: "select", options: ["P1 · Sewage backflow / overflow", "P2 · Toilet or sink blocked", "P3 · Slow drain / inspection"], required: true, half: true },
                { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), defaultValue: preset, half: true },
                { name: "address", label: "Address & landmark", type: "textarea", rows: 3, required: true },
              ]}
              submitLabel="Dispatch a crew"
              successTitle="Ticket raised."
              successMessage="Dispatch will call you in under 5 minutes with your crew's ETA."
              inputClassName="w-full rounded border border-white/15 bg-black/40 px-4 py-3 font-plex-mono text-sm text-white outline-none focus:border-[#b6ff3b] [&>option]:bg-[#111611]"
              labelClassName={`${hud} !text-[10px] text-[#b6ff3b]/80`}
              buttonClassName="mt-2 w-full rounded bg-[#b6ff3b] py-4 font-chakra text-xl font-bold text-black uppercase transition hover:bg-white"
              successClassName={`py-12 text-center font-chakra text-4xl font-bold uppercase ${green}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${hud} ${green}`}>&gt; dispatch --kolkata --24x7<span className="dp-blink">_</span></p>
            <h1 className="mt-5 font-chakra text-[clamp(3rem,7.6vw,6.8rem)] leading-[0.9] font-bold tracking-tight uppercase">
              <span className="ld-blur block">We see</span>
              <span className="ld-blur block" style={d(0.1)}>inside your</span>
              <span className={`ld-blur block ${green}`} style={d(0.2)}>drains.</span>
            </h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-white/65" style={d(0.3)}>Blocked sinks, overflowing chambers and choked society lines across Kolkata. Camera-led diagnosis, fixed prices and crews dispatched around the clock.</p>
            <div className="ld-up mt-8 flex flex-wrap gap-3" style={d(0.4)}>
              <Link href="#ticket" className="rounded bg-[#ff3b30] px-7 py-4 font-chakra text-lg font-bold uppercase transition hover:bg-[#b6ff3b] hover:text-black">Raise a ticket</Link>
              <a href={tel} className="rounded border border-white/40 px-7 py-4 font-chakra text-lg font-bold uppercase transition hover:border-[#b6ff3b] hover:text-[#b6ff3b]">Call dispatch</a>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.15)}><CamView photo={p.gallery[0]} priority /></div>
        </div>
      </section>

      <Priorities />

      <section className="py-20">
        <div className={wrap}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <Title code="services --all">What we clear.</Title>
            <Link href={to.services} className={`sv-fade inline-flex items-center gap-2 ${hud} ${green}`}>All services <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.slug} s={s} />)}
            <a href={tel} className="flex flex-col justify-between rounded-[20px] border border-[#ff3b30]/60 bg-[#ff3b30]/10 p-6 transition hover:bg-[#ff3b30]">
              <span className={`${hud} text-[#ff8a80]`}>P1 · Emergency</span>
              <span className="mt-10 font-chakra text-3xl font-bold uppercase">Sewage backing up? Call now.</span>
              <span className="mt-3 font-chakra text-2xl">{info.phone}</span>
            </a>
          </div>
        </div>
      </section>

      <PriceList />
      <Board />
      <Radar />
      <Closed />
      <Ticket />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover code="about --since 2017" title={<>Drains, <span className={green}>not guesswork.</span></>} intro="DrainPro started in 2017 with one jetting van on the EM Bypass and a simple idea: put a camera down the pipe before you charge anyone for anything. Today 24 vans cover Kolkata around the clock, every one with a camera and a fixed price list." photo={p.hero} />
      <section className="pb-8">
        <div className={`${wrap} grid gap-px overflow-hidden rounded-[20px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4`}>
          {[["24", "Vans on the road"], ["4 min", "Average call response"], ["30 min", "P1 target response"], ["24/7", "Dispatch, every day"]].map(([n, l], i) => (
            <div key={l} className="sv-up bg-[#111611] p-6" style={d(i * 0.06)}>
              <p className={`font-chakra text-5xl font-bold ${green}`}>{n}</p>
              <p className={`${hud} mt-2 text-white/50`}>{l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-20">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <Title code="protocol">How every crew works.</Title>
          <ol className="sv-kids space-y-3">
            {["Look first: camera or trap inspection before any work.", "Fixed price, confirmed before we start.", "No acid or caustic chemicals, ever.", "Drop sheets, shoe covers and a clean-up.", "Photos of the finished job, sent by SMS."].map((t, i) => (
              <li key={t} className="flex gap-4 rounded-[14px] border border-white/10 bg-[#111611] p-4"><span className={`font-plex-mono ${green}`}>0{i + 1}</span>{t}</li>
            ))}
          </ol>
        </div>
      </section>
      <Crew />
      <Radar />
      <Ticket />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover code="services --all" title={<>Five jobs, <span className={green}>fixed prices.</span></>} intro="From a clogged kitchen sink to a society sewer, every job has a priority code, a target response and a fixed price." side={<CamView photo={p.gallery[1]} label="DP-CAM 05" />} />
      <section className="pb-12">
        <div className={`${wrap} sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
          {services.map((s) => <ServiceCard key={s.slug} s={s} />)}
        </div>
      </section>
      <Priorities />
      <PriceList />
      <Ticket />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover code={`${s.code.toLowerCase()} --priority ${s.priority}`} title={s.name} intro={s.lead} photo={s.photo} />
      <section className="pb-16">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className={`${hud} mb-8 text-white/45`}><Link href={to.services} className="hover:text-[#b6ff3b]">Services</Link> / <span className="text-white">{s.code}</span></nav>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="sv-up rounded-[20px] border border-white/10 bg-[#111611] p-6 lg:col-span-2">
              <p className={`${hud} ${green}`}>&gt; job.log · sample ticket</p>
              <ol className="mt-5 font-plex-mono text-sm">
                {s.log.map(([t, e]) => (
                  <li key={t} className="grid grid-cols-[5rem_1fr] gap-4 border-b border-dashed border-white/10 py-3 last:border-0"><span className={green}>[{t}]</span><span className="text-white/80">{e}</span></li>
                ))}
              </ol>
            </div>
            <div className="sv-up rounded-[20px] border border-white/10 bg-[#111611] p-6">
              <div className="flex items-center justify-between"><PBadge p={s.priority} /><span className={`${hud} text-white/50`}>ETA {s.eta}</span></div>
              <p className={`mt-6 font-chakra text-6xl font-bold ${green}`}>{s.price}</p>
              <p className={`${hud} mt-1 text-white/45`}>Fixed price</p>
              <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-white/75">{s.kit.map((k) => <li key={k} className="flex gap-2"><span className={green}>+</span>{k}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className={wrap}>
          <Title code="procedure">From call to closed.</Title>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {s.steps.map(([t, b], i) => (
              <li key={t} className="sv-up rounded-[16px] border border-white/10 bg-[#111611] p-5" style={d(i * 0.08)}>
                <span className={`font-plex-mono text-sm ${green}`}>STEP {String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-chakra text-2xl font-bold uppercase">{t}</h3>
                <p className="mt-2 text-sm text-white/60">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title code="faq" className="lg:col-span-4">Asked on the phone.</Title>
          <Faq name={`dp-${s.slug}`} items={s.faq} className="space-y-3 lg:col-span-8" itemClassName="rounded-[14px] border border-white/10 bg-[#111611] px-5" summaryClassName="py-5 font-chakra text-xl font-semibold" answerClassName="pb-5 text-white/65" icon={<Plus className="size-5 text-[#b6ff3b]" />} />
        </div>
      </section>
      <section className="py-16">
        <div className={wrap}>
          <p className={`sv-fade ${hud} ${green}`}>&gt; related</p>
          <div className="sv-kids mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.filter((o) => o.slug !== slug).map((o) => <ServiceCard key={o.slug} s={o} />)}
          </div>
        </div>
      </section>
      <Ticket preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover code="contact --depot" title={<>Dispatch never <span className={green}>sleeps.</span></>} intro="Call or raise a ticket any time. The depot on the EM Bypass is where the vans live; visits by appointment." />
      <section className="pb-8">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {[["Dispatch 24/7", info.phone, tel], ["Email", info.email, `mailto:${info.email}`], ["Depot", info.address, "https://maps.google.com/?q=EM+Bypass+Kolkata+700107"]].map(([k, v, href], i) => (
            <a key={k} href={href} className="group sv-up rounded-[20px] border border-white/10 bg-[#111611] p-6 transition hover:border-[#b6ff3b]" style={d(i * 0.06)}>
              <p className={`${hud} ${green}`}>{k}</p>
              <p className="mt-3 font-chakra text-2xl font-bold break-words">{v}</p>
              <ArrowRight className="mt-6 size-5 text-white/40 transition group-hover:translate-x-1 group-hover:text-[#b6ff3b]" aria-hidden />
            </a>
          ))}
        </div>
        <div className={`${wrap} mt-6 grid gap-6 md:grid-cols-2`}>
          {info.hours.map(([k, v]) => <div key={k} className="rounded-[16px] border border-white/10 p-5"><p className={`${hud} text-white/45`}>{k}</p><p className="mt-1 font-chakra text-xl font-bold">{v}</p></div>)}
        </div>
      </section>
      <Radar />
      <Ticket />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover code="help --faq" title={<>Ask <span className={green}>dispatch.</span></>} intro="Response times, prices and guarantees, answered straight." />
      <section className="pb-12">
        <div className={`${wrap} mx-auto max-w-4xl space-y-12`}>
          {Object.entries(faq).map(([k, items]) => (
            <div key={k}>
              <h2 className={`sv-up ${hud} !text-sm ${green}`}>&gt; {k.toLowerCase()}</h2>
              <Faq name="dp-faq" items={items} className="mt-4 space-y-3" itemClassName="rounded-[14px] border border-white/10 bg-[#111611] px-5" summaryClassName="py-5 font-chakra text-xl font-semibold" answerClassName="pb-5 text-white/65" icon={<Plus className="size-5 text-[#b6ff3b]" />} />
            </div>
          ))}
        </div>
      </section>
      <Ticket />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover code={`legal --updated "${info.updated}"`} title={title} intro={`How ${info.legalName} handles tickets, visits, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[24px] border border-white/10 bg-[#111611] p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[16px] border border-white/10 p-5",
              tocTitle: `${hud} ${green}`,
              tocLink: "text-sm text-white/60 hover:text-[#b6ff3b] [&>span]:font-plex-mono [&>span]:text-[#b6ff3b]",
              section: "border-t border-dashed border-white/10 py-8 first:border-0 first:pt-0",
              h2: "font-chakra text-2xl font-bold uppercase md:text-3xl",
              num: "mr-3 font-plex-mono text-base text-[#b6ff3b]",
              p: "mt-4 leading-relaxed text-white/70",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-white/70 before:font-plex-mono before:text-[#b6ff3b] before:content-['+']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className={green}>policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className={green}>conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
