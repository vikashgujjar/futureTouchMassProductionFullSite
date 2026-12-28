import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Check, Clock, Mail, MapPin, MessageCircle, Plus, Sparkles, X, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { chat, combos, crew, green, info, links, menu, p, red, reviews, services, stories, to, type Service } from "./data";

/*
 * Glow Theory, the website: "Glow OS". The sticker-book landing page grown up into a glossy night-mode app: neon light
 * drifting behind frosted glass, a bento grid, story bars, stat meters and chat bubbles.
 */

const h = "font-unbounded font-black tracking-[-0.03em]";
const chip = "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold";
const wrap = "mx-auto max-w-[1320px] px-4 md:px-8";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const accents = ["#ff6ec7", "#d4ff4f", "#b79cff", "#7cf3ff"];

/* ───────────────────────── Frame ───────────────────────── */

function Glow({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="gt-blob absolute -top-24 -left-20 size-[28rem] rounded-full bg-[#ff6ec7]/40" />
      <div className="gt-blob absolute top-1/3 -right-24 size-[26rem] rounded-full bg-[#8b5cf6]/45 [animation-delay:-6s]" />
      <div className="gt-blob absolute -bottom-32 left-1/3 size-[22rem] rounded-full bg-[#d4ff4f]/25 [animation-delay:-12s]" />
    </div>
  );
}

function Logo() {
  return (
    <span className={`flex items-center gap-2 text-lg ${h}`}>
      <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-[#ff6ec7] via-[#b79cff] to-[#d4ff4f] text-sm text-[#0b0820]">✦</span>
      glow theory
    </span>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh px-3 pt-3">
      <div className={`gt-glass mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 rounded-2xl bg-[rgb(11_8_32/calc(var(--sh)*0.6))] px-4 shadow-[0_20px_40px_-20px_rgb(0_0_0/calc(var(--sh)*0.9))]`}>
        <Link href={to.home} aria-label="Glow Theory, home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              aria-current={l.key === active ? "page" : undefined}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${l.key === active ? "bg-[#d4ff4f] text-[#0b0820]" : "text-[#f4f0ff]/75 hover:bg-white/10 hover:text-[#f4f0ff]"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#book`} className="hidden rounded-xl bg-gradient-to-r from-[#ff6ec7] to-[#b79cff] px-5 py-2.5 text-sm font-bold text-[#0b0820] transition hover:brightness-110 sm:inline-block">
            book a slot ✦
          </Link>
          <Menu
            id="gt-menu"
            links={[{ label: "home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Zap className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-10 place-items-center rounded-xl bg-white/10"
            panelClassName="bg-[#0b0820] p-5 text-[#f4f0ff] bg-[radial-gradient(60%_40%_at_80%_10%,rgb(255_110_199/0.35),transparent),radial-gradient(60%_40%_at_10%_90%,rgb(139_92_246/0.4),transparent)]"
            top={<Logo />}
            closeClassName="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold"
            linkClassName={`block py-2 text-5xl lowercase ${h} transition hover:text-[#d4ff4f]`}
            currentClassName="gt-shine"
            bottom={<p className="text-sm text-[#f4f0ff]/65">open every day 11–22 · {info.phone}</p>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-20 pb-8">
      <Glow className="opacity-50" />
      <div className={`${wrap} relative`}>
        <p className={`sv-up text-[15vw] leading-[0.85] lowercase md:text-[10rem] ${h}`}>
          stay <span className="gt-shine">glowy</span>
        </p>
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          {[
            ["find us", info.address],
            ["open", "every day 11:00 – 22:00"],
            ["dm", `${info.phone} · ${info.email}`],
          ].map(([k, v]) => (
            <div key={k} className="gt-glass rounded-2xl p-5">
              <p className="text-xs font-semibold text-[#d4ff4f] uppercase">{k}</p>
              <p className="mt-2 text-sm text-[#f4f0ff]/80">{v}</p>
            </div>
          ))}
          <nav aria-label="Footer" className="gt-glass rounded-2xl p-5">
            <p className="text-xs font-semibold text-[#d4ff4f] uppercase">pages</p>
            <ul className="mt-2 grid grid-cols-2 gap-1 text-sm text-[#f4f0ff]/80">
              {[{ label: "home", href: to.home }, ...links, { label: "privacy", href: to.privacy }, { label: "terms", href: to.terms }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#ff6ec7]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 text-xs text-[#f4f0ff]/45">© 2026 {info.legalName} · made with too much iced coffee in Khar</p>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-xl focus:bg-[#d4ff4f] focus:px-4 focus:py-2 focus:text-[#0b0820]">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

function Cover({ tag, title, shine, intro, pills = [] }: { tag: string; title: string; shine: string; intro: string; pills?: string[] }) {
  return (
    <section className="relative -mt-[4.75rem] overflow-hidden pt-[4.75rem]">
      <Glow />
      <div className={`${wrap} relative pt-16 pb-20 md:pt-24`}>
        <span className={`ld-fade ${chip} gt-glass`}>
          <Sparkles className="size-3.5 text-[#d4ff4f]" aria-hidden /> {tag}
        </span>
        <h1 className={`mt-6 text-[clamp(2.8rem,9vw,8rem)] leading-[0.92] lowercase ${h}`}>
          <span className="ld-blur block">{title}</span>
          <span className="ld-blur gt-shine block" style={d(0.12)}>{shine}</span>
        </h1>
        <p className="ld-up mt-8 max-w-xl text-lg text-[#f4f0ff]/75" style={d(0.25)}>{intro}</p>
        {pills.length > 0 && (
          <ul className="ld-up mt-8 flex flex-wrap gap-2" style={d(0.35)}>
            {pills.map((x, i) => (
              <li key={x} className={`${chip} text-[#0b0820]`} style={{ background: accents[i % 4] }}>{x}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function Title({ tag, children, className = "" }: { tag: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <span className={`sv-fade ${chip} bg-white/10 text-[#d4ff4f]`}>{tag}</span>
      <h2 className={`sv-up mt-4 text-4xl leading-[0.95] lowercase md:text-6xl ${h}`}>{children}</h2>
    </div>
  );
}

/** Rating meter: five pills, filled up to the score. */
function Meter({ label, value, max = 5, color = "#d4ff4f" }: { label: string; value: number; max?: number; color?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-[#f4f0ff]/70">{label}</span>
      <span className="flex gap-1" role="img" aria-label={`${value} out of ${max}`}>
        {Array.from({ length: max }, (_, i) => (
          <span key={i} className="h-2 w-5 rounded-full" style={{ background: i < value ? color : "rgb(255 255 255 / 0.12)" }} />
        ))}
      </span>
    </div>
  );
}

function DropCard({ s, i }: { s: Service; i: number }) {
  return (
    <Link href={to.service(s.slug)} className="gt-glass group relative block overflow-hidden rounded-[1.75rem] p-3 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgb(255_110_199/0.5)]">
      <div className="relative overflow-hidden rounded-[1.25rem]">
        <Photo photo={s.photo} sizes="(min-width:1024px) 24vw, 90vw" frameClassName="aspect-[4/5]" className="transition-transform duration-[1.2s] group-hover:scale-110" />
        <span className={`${chip} absolute top-3 left-3 text-[#0b0820]`} style={{ background: accents[i % 4] }}>{s.tag}</span>
        <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-[#0b0820]/70 backdrop-blur transition group-hover:rotate-45 group-hover:bg-[#d4ff4f] group-hover:text-[#0b0820]">
          <ArrowUpRight className="size-5" aria-hidden />
        </span>
      </div>
      <div className="px-2 pt-4 pb-2">
        <h3 className={`text-xl lowercase ${h}`}>{s.name}</h3>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-[#f4f0ff]/65">{s.time}</span>
          <span className="text-lg font-bold">{s.price}</span>
        </div>
      </div>
    </Link>
  );
}

function Book({ preset, title = "lock in", shine = "your slot" }: { preset?: string; title?: string; shine?: string }) {
  return (
    <section id="book" className="relative overflow-hidden py-24 md:py-32">
      <Glow />
      <div className={`${wrap} relative grid items-center gap-12 lg:grid-cols-2`}>
        <div>
          <Title tag="booking takes 30 sec">
            {title} <span className="gt-shine">{shine}</span>
          </Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-[#f4f0ff]/70">We confirm on WhatsApp in minutes. Walk-ins welcome, but booking skips the queue.</p>
          <ul className="sv-fade mt-8 flex flex-wrap gap-2">
            {["student pricing Mon–Thu", "open till 10", "no deposits"].map((x, i) => (
              <li key={x} className={`${chip} text-[#0b0820]`} style={{ background: accents[i % 4] }}>
                <Check className="size-3.5" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="sv-up gt-glass rounded-[2rem] p-6 md:p-8">
          <ContactForm
            fields={[
              { name: "name", label: "your name", type: "text", required: true, half: true },
              { name: "phone", label: "whatsapp", type: "tel", required: true, half: true },
              { name: "service", label: "what are we doing", type: "select", options: [...services.map((s) => s.name), "something from the menu"], defaultValue: preset, required: true },
              { name: "date", label: "day", type: "date", required: true, half: true },
              { name: "time", label: "time", type: "time", half: true },
              { name: "notes", label: "inspo / notes", type: "textarea", rows: 2 },
            ]}
            submitLabel="send it ✦"
            successTitle="slot requested!"
            successMessage="check WhatsApp, we'll confirm in a few minutes."
            inputClassName="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[#f4f0ff] outline-none transition placeholder:text-white/30 focus:border-[#d4ff4f] [&>option]:text-[#0b0820]"
            labelClassName="text-xs font-semibold text-[#f4f0ff]/70"
            buttonClassName="mt-2 w-full rounded-xl bg-gradient-to-r from-[#ff6ec7] via-[#b79cff] to-[#d4ff4f] px-6 py-4 font-unbounded font-black text-[#0b0820] transition hover:brightness-110"
            successClassName="py-10 text-center font-unbounded text-2xl font-black"
          />
        </div>
      </div>
    </section>
  );
}

function Crew() {
  return (
    <section className={`${wrap} py-24 md:py-32`}>
      <Title tag="the crew">collect the <span className="gt-shine">whole set</span></Title>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {crew.map((m, i) => (
          <figure key={m.name} className="sv-up gt-glass rounded-[1.75rem] p-3">
            <div className="relative overflow-hidden rounded-[1.25rem]">
              <Photo photo={p.team[i]} alt={`Portrait of ${m.name}`} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5]" />
              <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0b0820] to-transparent" />
              <figcaption className="absolute bottom-4 left-4">
                <p className={`text-3xl lowercase ${h}`}>{m.name}</p>
                <p className="text-sm text-[#f4f0ff]/75">{m.role}</p>
              </figcaption>
            </div>
            <div className="space-y-2.5 px-2 py-4">
              {m.stats.map(([k, v]) => (
                <div key={k}>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#f4f0ff]/70">{k}</span>
                    <span className="font-bold">{v}</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-white/10">
                    <div className="sv-clip-x h-full rounded-full" style={{ width: `${v}%`, background: accents[i] }} />
                  </div>
                </div>
              ))}
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Vibes() {
  return (
    <section className={`${wrap} grid gap-6 py-24 md:grid-cols-2`}>
      <div className="sv-up gt-glass rounded-[1.75rem] p-7">
        <p className={`${chip} bg-[#d4ff4f] text-[#0b0820]`}>green flags</p>
        <ul className="mt-6 space-y-3">
          {green.map((x) => (
            <li key={x} className="flex items-center gap-3 text-lg">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#d4ff4f]/15 text-[#d4ff4f]"><Check className="size-4" aria-hidden /></span>
              {x}
            </li>
          ))}
        </ul>
      </div>
      <div className="sv-up gt-glass rounded-[1.75rem] p-7">
        <p className={`${chip} bg-[#ff6ec7] text-[#0b0820]`}>red flags we skip</p>
        <ul className="mt-6 space-y-3">
          {red.map((x) => (
            <li key={x} className="flex items-center gap-3 text-lg text-[#f4f0ff]/75 line-through decoration-[#ff6ec7]/70">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#ff6ec7]/15 text-[#ff6ec7]"><X className="size-4" aria-hidden /></span>
              {x}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── Home ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="relative -mt-[4.75rem] overflow-hidden pt-[4.75rem]">
        <Glow />
        <div className={`${wrap} relative grid gap-4 pt-10 pb-16 md:pt-16 lg:grid-cols-12 lg:grid-rows-[auto_auto]`}>
          {/* Bento */}
          <div className="ld-up gt-glass flex flex-col justify-between rounded-[2rem] p-7 md:p-10 lg:col-span-7 lg:row-span-2">
            <span className={`${chip} w-fit bg-[#d4ff4f] text-[#0b0820]`}>● open now · till 10pm</span>
            <h1 className={`mt-10 text-[clamp(3rem,8vw,7.4rem)] leading-[0.9] lowercase ${h}`}>
              <span className="ld-blur block">your</span>
              <span className="ld-blur gt-shine block" style={d(0.1)}>glow-up</span>
              <span className="ld-blur block" style={d(0.2)}>era starts</span>
              <span className="ld-blur block" style={d(0.3)}>here.</span>
            </h1>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-sm text-[#f4f0ff]/75">Hair, skin and nails on Linking Road. Honest prices on the wall, student pricing always, open every day.</p>
              <div className="flex gap-2">
                <Link href={to.services} className="rounded-xl bg-[#f4f0ff] px-5 py-3 font-bold text-[#0b0820] transition hover:bg-[#d4ff4f]">see menu</Link>
                <Link href={`${to.contact}#book`} className="rounded-xl bg-white/10 px-5 py-3 font-bold transition hover:bg-white/20">book</Link>
              </div>
            </div>
          </div>
          <div className="ld-scale relative min-h-72 overflow-hidden rounded-[2rem] lg:col-span-5" style={d(0.1)}>
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 40vw, 100vw" frameClassName="absolute inset-0" />
            <span className={`${chip} gt-glass absolute bottom-4 left-4`}>
              <Sparkles className="size-3.5 text-[#ff6ec7]" aria-hidden /> live from the chair
            </span>
          </div>
          <div className="ld-up grid grid-cols-2 gap-4 lg:col-span-5" style={d(0.2)}>
            <div className="rounded-[2rem] bg-[#ff6ec7] p-6 text-[#0b0820]">
              <p className={`text-5xl ${h}`}>4.9</p>
              <p className="mt-2 text-sm font-semibold">2,300+ reviews and counting</p>
            </div>
            <div className="rounded-[2rem] bg-[#d4ff4f] p-6 text-[#0b0820]">
              <p className={`text-5xl ${h}`}>-20%</p>
              <p className="mt-2 text-sm font-semibold">students, Mon–Thu, always</p>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden border-y border-white/10 bg-white/5 py-4">
          <div className="marquee" style={{ "--speed": "30s" } as CSSProperties} aria-hidden>
            {[0, 1].map((k) => (
              <span key={k} className="flex shrink-0">
                {["glass skin", "copper glow", "chrome nails", "wolf cuts", "brow lamination", "bubble braids", "lash lift", "silk press"].map((x, i) => (
                  <span key={x} className={`flex items-center gap-5 px-5 text-2xl lowercase whitespace-nowrap ${h}`} style={{ color: accents[i % 4] }}>
                    {x} <span className="text-[#f4f0ff]/40">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-24 md:py-32`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Title tag="the drops">what everyone&apos;s <span className="gt-shine">booking</span></Title>
          <Link href={to.services} className="sv-fade inline-flex items-center gap-1 font-bold text-[#d4ff4f] hover:underline">full menu <ArrowUpRight className="size-4" aria-hidden /></Link>
        </div>
        <div className="sv-kids mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <DropCard key={s.slug} s={s} i={i} />
          ))}
        </div>
      </section>

      {/* Combos */}
      <section className={`${wrap} pb-24`}>
        <div className="grid gap-5 md:grid-cols-3">
          {combos.map(([name, what, was, now], i) => (
            <div key={name} className="sv-up relative overflow-hidden rounded-[1.75rem] p-7 text-[#0b0820]" style={{ background: accents[i] }}>
              <p className="text-xs font-bold uppercase">combo</p>
              <p className={`mt-3 text-3xl lowercase ${h}`}>{name}</p>
              <p className="mt-2 font-medium">{what}</p>
              <p className="mt-8 flex items-baseline gap-3">
                <span className={`text-4xl ${h}`}>{now}</span>
                <span className="line-through opacity-60">{was}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Story bars */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <Glow className="opacity-60" />
        <div className={`${wrap} relative`}>
          <Title tag="lore">from a bedroom <span className="gt-shine">to shop 7</span></Title>
          <div className="scrollbar-none mt-12 snap-x snap-mandatory overflow-x-auto">
            <ol className="flex w-max gap-4">
              {stories.map(([y, t, b, photo], i) => (
                <li key={y} className="relative w-[78vw] shrink-0 snap-start overflow-hidden rounded-[1.75rem] sm:w-[22rem]">
                  <Photo photo={photo} sizes="360px" frameClassName="aspect-[9/14]" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0b0820]/70 via-transparent to-[#0b0820]" />
                  <div className="absolute inset-x-4 top-4 flex gap-1">
                    {stories.map((_, k) => (
                      <span key={k} className={`h-1 flex-1 rounded-full ${k <= i ? "bg-white" : "bg-white/30"}`} />
                    ))}
                  </div>
                  <div className="absolute inset-x-5 bottom-5">
                    <p className={`text-4xl ${h}`} style={{ color: accents[i % 4] }}>{y}</p>
                    <p className="mt-2 text-xl font-bold">{t}</p>
                    <p className="mt-1 text-sm text-[#f4f0ff]/80">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Vibes />
      <Crew />

      {/* Reviews as posts */}
      <section className={`${wrap} pb-24`}>
        <Title tag="the comments">people are <span className="gt-shine">talking</span></Title>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <figure key={r.n} className="sv-up gt-glass rounded-[1.75rem] p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full font-bold text-[#0b0820]" style={{ background: accents[i] }}>{r.n[1].toUpperCase()}</span>
                <div>
                  <p className="font-bold">{r.n}</p>
                  <p className="text-xs text-[#f4f0ff]/55">{r.s}</p>
                </div>
              </div>
              <blockquote className="mt-5 text-lg">{r.q}</blockquote>
              <p className="mt-5 text-[#ff6ec7]" aria-label="5 stars">★★★★★</p>
            </figure>
          ))}
        </div>
      </section>

      <Book />
    </Page>
  );
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
    <Page current="about">
      <Cover tag="the lore" title="we started with" shine="a ring light" intro="In 2021 Zoya did nails from her bedroom in Khar. Five years later there are fourteen of us on Linking Road, open every day till 10." pills={["est. 2021", "14 humans", "1 lounge dog"]} />

      <section className={`${wrap} pb-24`}>
        <ol className="relative space-y-6 border-l-2 border-dashed border-white/15 pl-8 md:pl-12">
          {stories.map(([y, t, b, photo], i) => (
            <li key={y} className="sv-up gt-glass relative grid gap-5 rounded-[1.75rem] p-4 md:grid-cols-[14rem_1fr] md:p-5">
              <span aria-hidden className="absolute top-8 -left-[2.6rem] size-5 rounded-full border-4 border-[#0b0820] md:-left-[3.6rem]" style={{ background: accents[i % 4] }} />
              <Photo photo={photo} sizes="224px" frameClassName="aspect-[4/3] rounded-[1.25rem]" />
              <div className="self-center">
                <p className={`text-4xl ${h}`} style={{ color: accents[i % 4] }}>{y}</p>
                <p className="mt-2 text-2xl font-bold">{t}</p>
                <p className="mt-2 text-[#f4f0ff]/70">{b}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} grid gap-4 pb-8 md:grid-cols-4`}>
        {[["2,300+", "reviews"], ["14", "humans"], ["11–22", "every single day"], ["0", "surprise add-ons"]].map(([n, l], i) => (
          <div key={l} className="sv-up rounded-[1.75rem] p-6 text-[#0b0820]" style={{ background: accents[i] }}>
            <p className={`text-5xl ${h}`}>{n}</p>
            <p className="mt-2 font-semibold">{l}</p>
          </div>
        ))}
      </section>

      <Vibes />
      <Crew />
      <Book title="come" shine="hang out" />
    </Page>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  return (
    <Page current="services">
      <Cover tag="the menu" title="pick your" shine="glow-up" intro="Four drops everyone's booking, the full menu of moods, and combos that save you money. Prices on the wall, no surprises." pills={["student pricing", "open till 10", "walk-ins ok"]} />

      <section className={`${wrap} pb-24`}>
        <div className="sv-kids grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <DropCard key={s.slug} s={s} i={i} />
          ))}
        </div>
      </section>

      <section className={`${wrap} pb-24`}>
        <Title tag="everything else">the full <span className="gt-shine">menu</span></Title>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {Object.entries(menu).map(([k, items], i) => (
            <div key={k} className="sv-up gt-glass rounded-[1.75rem] p-6">
              <p className={`text-2xl lowercase ${h}`} style={{ color: accents[i] }}>{k}</p>
              <ul className="mt-5 divide-y divide-white/10">
                {items.map(([n, price]) => (
                  <li key={n} className="flex items-center justify-between gap-4 py-3">
                    <span>{n}</span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold">{price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={`${wrap} pb-24`}>
        <Title tag="save money">combos</Title>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {combos.map(([name, what, was, now], i) => (
            <div key={name} className="sv-up rounded-[1.75rem] p-7 text-[#0b0820]" style={{ background: accents[i] }}>
              <p className={`text-3xl lowercase ${h}`}>{name}</p>
              <p className="mt-2 font-medium">{what}</p>
              <p className="mt-8 flex items-baseline gap-3">
                <span className={`text-4xl ${h}`}>{now}</span>
                <span className="line-through opacity-60">{was}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${wrap} pb-8`}>
        <div className="sv-up gt-glass flex flex-wrap items-center justify-between gap-6 rounded-[2rem] p-8 md:p-10">
          <div>
            <p className={`${chip} bg-[#b79cff] text-[#0b0820]`}>glow club</p>
            <p className={`mt-4 text-3xl lowercase md:text-4xl ${h}`}>₹499/month. 15% off everything.</p>
            <p className="mt-2 text-[#f4f0ff]/70">Plus a birthday blowout and first dibs on weekend slots. Cancel any time.</p>
          </div>
          <Link href={`${to.contact}#book`} className="rounded-xl bg-[#f4f0ff] px-6 py-3 font-bold text-[#0b0820] hover:bg-[#d4ff4f]">join at your next visit</Link>
        </div>
      </section>

      <Book />
    </Page>
  );
}

/* ───────────────────────── Service detail ───────────────────────── */

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const i = services.indexOf(s);
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <section className="relative -mt-[4.75rem] overflow-hidden pt-[4.75rem]">
        <Glow />
        <div className={`${wrap} relative grid gap-4 pt-10 pb-16 md:pt-16 lg:grid-cols-12`}>
          <div className="ld-up gt-glass rounded-[2rem] p-7 md:p-10 lg:col-span-7">
            <nav aria-label="Breadcrumb" className="text-sm text-[#f4f0ff]/60">
              <Link href={to.services} className="hover:text-[#d4ff4f]">menu</Link> / <span className="text-[#f4f0ff]">{s.name.toLowerCase()}</span>
            </nav>
            <span className={`${chip} mt-6 text-[#0b0820]`} style={{ background: accents[i % 4] }}>{s.tag}</span>
            <h1 className={`mt-4 text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.92] lowercase ${h}`}>{s.name}</h1>
            <p className="mt-6 max-w-xl text-lg text-[#f4f0ff]/80">{s.tea}</p>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {[["price", s.price], ["time", s.time], ["lasts", s.lasts]].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-white/5 p-4">
                  <dt className="text-xs text-[#f4f0ff]/55">{k}</dt>
                  <dd className="mt-1 font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="ld-scale relative min-h-80 overflow-hidden rounded-[2rem] lg:col-span-5" style={d(0.1)}>
            <Photo photo={s.photo} priority sizes="(min-width:1024px) 40vw, 100vw" frameClassName="absolute inset-0" />
          </div>
        </div>
      </section>

      <section className={`${wrap} grid gap-5 pb-24 lg:grid-cols-12`}>
        <div className="sv-up gt-glass rounded-[1.75rem] p-7 lg:col-span-5">
          <p className={`${chip} bg-[#d4ff4f] text-[#0b0820]`}>vibe check</p>
          <div className="mt-6 space-y-4">
            {s.vibe.map(([k, v], k2) => (
              <Meter key={k} label={k} value={v} color={accents[k2 % 4]} />
            ))}
          </div>
          <p className={`${chip} mt-10 bg-[#ff6ec7] text-[#0b0820]`}>in the box</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {s.includes.map((x) => (
              <li key={x} className={`${chip} bg-white/10`}>
                <Check className="size-3.5 text-[#d4ff4f]" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <p className={`sv-fade ${chip} bg-white/10 text-[#d4ff4f]`}>how it goes</p>
          <ol className="mt-5 space-y-3">
            {s.steps.map(([t, b], k) => (
              <li key={t} className="sv-up gt-glass flex gap-5 rounded-[1.5rem] p-5">
                <span className={`grid size-12 shrink-0 place-items-center rounded-2xl text-lg text-[#0b0820] ${h}`} style={{ background: accents[k % 4] }}>{k + 1}</span>
                <div>
                  <p className="text-xl font-bold">{t}</p>
                  <p className="mt-1 text-[#f4f0ff]/70">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} grid gap-5 pb-24 md:grid-cols-2`}>
        <div className="sv-up rounded-[1.75rem] bg-[#d4ff4f] p-7 text-[#0b0820]">
          <p className={`text-2xl ${h}`}>do ✓</p>
          <ul className="mt-5 space-y-2 text-lg">
            {s.dos.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
        <div className="sv-up rounded-[1.75rem] bg-[#ff6ec7] p-7 text-[#0b0820]">
          <p className={`text-2xl ${h}`}>don&apos;t ✕</p>
          <ul className="mt-5 space-y-2 text-lg">
            {s.donts.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </section>

      <section className={`${wrap} pb-24`}>
        <Title tag="q's">asked a lot</Title>
        <ChatFaq name={`gt-${s.slug}`} items={s.faq} />
      </section>

      <section className={`${wrap} pb-8`}>
        <Title tag="also hot">you might like</Title>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {others.map((o) => (
            <DropCard key={o.slug} s={o} i={services.indexOf(o)} />
          ))}
        </div>
      </section>

      <Book preset={s.name} title="book the" shine={s.name.toLowerCase()} />
    </Page>
  );
}

/** Questions as a chat: the guest's bubble on the right, ours opens below it. */
function ChatFaq({ name, items }: { name: string; items: [string, string][] }) {
  return (
    <div className="mt-8 space-y-3">
      {items.map(([q, a]) => (
        <details key={q} name={name} className="faq sv-up group">
          <summary className="ml-auto flex w-fit max-w-[90%] items-center gap-3 rounded-[1.5rem] rounded-br-md bg-gradient-to-r from-[#ff6ec7] to-[#b79cff] px-5 py-3 font-semibold text-[#0b0820]">
            {q}
            <Plus className="faq-icon size-4 shrink-0" aria-hidden />
          </summary>
          <p className="gt-glass mt-2 w-fit max-w-[90%] rounded-[1.5rem] rounded-bl-md px-5 py-3 text-[#f4f0ff]/90">{a}</p>
        </details>
      ))}
    </div>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <Page current="contact">
      <Cover tag="dm us" title="slide into" shine="our DMs" intro="Shop 7 on Linking Road, Khar. Open every day 11 to 10. WhatsApp is fastest; we answer in minutes during opening hours." pills={["walk-ins ok", "pets welcome", "step-free"]} />
      <section className={`${wrap} grid gap-4 pb-24 md:grid-cols-2 lg:grid-cols-4`}>
        {[
          { icon: MessageCircle, k: "whatsapp", v: info.phone, href: `https://wa.me/${info.phone.replace(/\D/g, "")}`, c: accents[1] },
          { icon: Mail, k: "email", v: info.email, href: `mailto:${info.email}`, c: accents[0] },
          { icon: MapPin, k: "find us", v: info.address, href: "https://maps.google.com/?q=Linking+Road+Khar+West+Mumbai", c: accents[2] },
          { icon: Clock, k: "open", v: "every day, 11:00 – 22:00", href: "#book", c: accents[3] },
        ].map(({ icon: Icon, k, v, href, c }) => (
          <a key={k} href={href} className="sv-up gt-glass group flex flex-col justify-between gap-10 rounded-[1.75rem] p-6 transition hover:-translate-y-1">
            <span className="grid size-12 place-items-center rounded-2xl text-[#0b0820]" style={{ background: c }}>
              <Icon className="size-5" aria-hidden />
            </span>
            <span>
              <span className="text-xs font-semibold text-[#f4f0ff]/55 uppercase">{k}</span>
              <span className="mt-1 block text-lg font-bold break-words">{v}</span>
            </span>
          </a>
        ))}
      </section>

      <section className={`${wrap} grid items-center gap-10 pb-8 lg:grid-cols-2`}>
        <figure className="sv-scale gt-glass overflow-hidden rounded-[2rem] p-3">
          <svg viewBox="0 0 600 420" className="w-full rounded-[1.5rem] bg-[#140f33]" role="img" aria-label="Map: Glow Theory, Shop 7 on Linking Road, Khar West, near Khar station">
            {Array.from({ length: 10 }, (_, k) => (
              <path key={k} d={`M0 ${k * 46} L600 ${k * 46 - 80}`} stroke="#ffffff" strokeOpacity="0.05" />
            ))}
            <path d="M120 0 L220 420" stroke="#b79cff" strokeOpacity="0.5" strokeWidth="16" strokeLinecap="round" />
            <path d="M0 250 L600 190" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="10" />
            <text x="232" y="60" className="fill-[#b79cff] font-unbounded text-[12px] font-black">LINKING RD</text>
            <circle cx="540" cy="360" r="10" fill="#7cf3ff" />
            <text x="440" y="395" className="fill-[#f4f0ff]/70 text-[12px]">Khar station</text>
            <path d="M540 350 L540 200 L190 240" fill="none" stroke="#d4ff4f" strokeWidth="3" strokeDasharray="4 8" strokeLinecap="round" />
            <g transform="translate(180 240)">
              <circle r="34" fill="#ff6ec7" fillOpacity="0.25" className="animate-ping" style={{ transformOrigin: "0 0" }} />
              <circle r="18" fill="#ff6ec7" />
              <text y="6" textAnchor="middle" className="fill-[#0b0820] text-[16px] font-black">✦</text>
            </g>
            <text x="210" y="290" className="fill-[#f4f0ff] font-unbounded text-[16px] font-black">shop 7</text>
          </svg>
        </figure>
        <div>
          <Title tag="getting here">easy to find, <span className="gt-shine">hard to leave</span></Title>
          <ul className="mt-8 space-y-3">
            {[
              ["train", "Khar station, west exit. Ten minutes on foot down Linking Road."],
              ["auto / cab", "Drop at Shop 7, Linking Road. Look for the lilac door."],
              ["access", "Ground floor, step-free. The lounge has a water bowl for dogs."],
            ].map(([k, v], i) => (
              <li key={k} className="sv-up gt-glass flex gap-4 rounded-[1.5rem] p-5">
                <span className={`${chip} h-fit text-[#0b0820]`} style={{ background: accents[i] }}>{k}</span>
                <span className="text-[#f4f0ff]/80">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Book />
    </Page>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function FaqPage() {
  return (
    <Page current="faq">
      <Cover tag="faq" title="you asked," shine="we answered" intro="Real questions from real DMs. If yours isn't here, WhatsApp us and a human replies in minutes." />
      <section className={`${wrap} grid gap-5 pb-24 lg:grid-cols-2`}>
        {Object.entries(chat).map(([k, items], i) => (
          <div key={k} className="sv-up gt-glass rounded-[2rem] p-6 md:p-8">
            <p className={`${chip} text-[#0b0820]`} style={{ background: accents[i % 4] }}>#{k.replace(" ", "")}</p>
            <ChatFaq name="gt-faq" items={items} />
          </div>
        ))}
      </section>
      <Book title="still got" shine="questions?" />
    </Page>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

function Legal({ current, title, shine, sections }: { current: PageKey; title: string; shine: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover tag={`updated ${info.updated}`} title={title} shine={shine} intro={`The boring-but-important bit: how ${info.legalName} handles your bookings, payments and data.`} />
      <section className={`${wrap} pb-24`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "gt-glass rounded-[1.5rem] p-6",
            tocTitle: "text-xs font-semibold uppercase text-[#d4ff4f]",
            tocLink: "text-sm text-[#f4f0ff]/70 hover:text-[#ff6ec7] [&>span]:font-bold [&>span]:text-[#b79cff]",
            section: "gt-glass mb-4 rounded-[1.5rem] p-6 md:p-8",
            h2: "font-unbounded text-2xl font-black lowercase",
            num: "mr-2 text-[#ff6ec7]",
            p: "mt-4 leading-relaxed text-[#f4f0ff]/75",
            ul: "mt-4 space-y-2",
            li: "flex gap-3 leading-relaxed text-[#f4f0ff]/75 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#d4ff4f] before:content-['']",
          }}
        />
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
    privacy: () => <Legal current="privacy" title="privacy" shine="policy" sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title="terms &" shine="conditions" sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
