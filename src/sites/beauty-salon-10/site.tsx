import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Clock, FlaskConical, MapPin, Phone, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { Photo as PhotoData } from "@/types/template";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, info, levels, links, p, reviews, services, shades, spots, team, to, type Service } from "./data";

/*
 * Halo Hair Lab, the website: "The Colour Archive". The landing page's black-and-copper night becomes a bright
 * colour archive: real-looking hair tresses hang from a rail, every signature is a printed colour chip with its
 * formula, lift is read on a level 1–10 scale, and the lab itself is a photograph with numbered hotspots.
 */

const serif = "font-dm-serif tracking-[-0.01em]";
const label = "text-[11px] font-semibold tracking-[0.24em] uppercase";
const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const code = (s: Service) => `HL-${String(services.indexOf(s) + 1).padStart(2, "0")}`;

const tress = (c: string): CSSProperties => ({
  background: `linear-gradient(90deg, rgb(0 0 0 / .45), transparent 22%, rgb(255 255 255 / .35) 44%, transparent 58%, rgb(0 0 0 / .4)), repeating-linear-gradient(91deg, rgb(255 255 255 / .12) 0 1px, transparent 1px 4px, rgb(0 0 0 / .16) 4px 5px, transparent 5px 9px), ${c}`,
});

/* ───────────────────────── Swatches ───────────────────────── */

/** A hair tress swatch: a steel clip and a tapered strand of colour. */
function Tress({ c, className = "", style }: { c: string; className?: string; style?: CSSProperties }) {
  return (
    <span className={`hl-sway relative flex flex-col items-center ${className}`} style={style} aria-hidden>
      <span className="z-10 h-4 w-[70%] rounded-sm bg-[linear-gradient(180deg,#d9d6d2,#8d8984)] shadow" />
      <span className="-mt-1 w-full flex-1 [clip-path:polygon(0_0,100%_0,88%_100%,50%_96%,12%_100%)]" style={tress(c)} />
    </span>
  );
}

/** The level scale, 1 (black) to 10 (lightest blonde), with the service's lift range marked. */
function Lift({ lift, compact }: { lift: readonly [number, number]; compact?: boolean }) {
  const none = lift[0] === 0 && lift[1] === 0;
  return (
    <div role="img" aria-label={none ? "No lift: deposits colour only" : `Lifts from level ${lift[0]} to level ${lift[1]}`}>
      <div className={`grid grid-cols-10 gap-0.5 ${compact ? "h-3" : "h-12"}`}>
        {levels.map((c, i) => {
          const lvl = i + 1;
          const on = !none && lvl >= lift[0] && lvl <= lift[1];
          return (
            <span key={c} className={`relative rounded-[3px] ${on || none ? "" : "opacity-25"}`} style={{ background: c }}>
              {!compact && <span className={`absolute inset-x-0 bottom-1 text-center text-[10px] ${lvl > 6 ? "text-[#1c1714]" : "text-white/80"}`}>{lvl}</span>}
            </span>
          );
        })}
      </div>
      {!compact && <p className="mt-2 text-sm text-[#1c1714]/60">{none ? "No lift: deposits colour and shine only." : `Lifts level ${lift[0]} → ${lift[1]}`}</p>}
    </div>
  );
}

/** A signature as a printed colour chip. */
function Chip({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group block overflow-hidden rounded-[1.25rem] bg-white shadow-[0_1px_0_rgb(28_23_20/0.08),0_30px_50px_-40px_rgb(28_23_20/0.6)] transition duration-500 hover:-translate-y-1.5 hover:rotate-[-0.6deg]">
      <div className="relative h-44 overflow-hidden" style={{ background: `linear-gradient(135deg, ${s.from}, ${s.toC})` }}>
        <Photo photo={s.photo} sizes="(min-width:1024px) 20vw, 90vw" frameClassName="absolute inset-0" className="opacity-0 transition duration-700 group-hover:opacity-100" />
        <span className="absolute top-3 left-3 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.15em] backdrop-blur">{code(s)}</span>
        <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-[#1c1714] text-white transition group-hover:rotate-45">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>
      <div className="p-5">
        <h3 className={`${serif} text-3xl leading-none`}>{s.name}</h3>
        <p className="mt-3 line-clamp-2 text-sm text-[#1c1714]/65">{s.d}</p>
        <div className="mt-4">
          <Lift lift={s.lift} compact />
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#1c1714]/15 pt-3 text-sm">
          <span className="text-[#1c1714]/60">{s.time}</span>
          <span className={`${serif} text-xl`}>{s.pr}</span>
        </div>
      </div>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-2" aria-label="Halo Hair Lab, home">
      <span className="relative grid size-9 place-items-center">
        <span className="absolute inset-0 rounded-full border-2 border-[#b5532a]" />
        <span className={`${serif} text-xl leading-none`}>h</span>
      </span>
      <span className="leading-none">
        <span className={`block ${serif} text-2xl`}>Halo</span>
        <span className="block text-[9px] font-semibold tracking-[0.3em] text-[#1c1714]/55 uppercase">hair lab</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-[rgb(244_239_232/calc(0.7+var(--sh)*0.28))] shadow-[0_1px_0_rgb(28_23_20/calc(var(--sh)*0.1))] backdrop-blur-lg">
      <div className={`${wrap} flex h-[74px] items-center justify-between gap-6`}>
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-4 py-2 text-[15px] font-medium transition ${l.key === active ? "bg-[#1c1714] text-[#f4efe8]" : "hover:bg-[#1c1714]/5"}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#book`} className="hidden items-center gap-2 rounded-full bg-[#b5532a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1c1714] sm:inline-flex">
            <FlaskConical className="size-4" aria-hidden /> Free consultation
          </Link>
          <Menu
            id="hl-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<FlaskConical className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-11 place-items-center rounded-full bg-[#1c1714] text-white"
            panelClassName="bg-[#f4efe8] p-6 text-[#1c1714]"
            top={<Logo />}
            closeClassName="rounded-full border border-[#1c1714]/25 px-4 py-2 text-sm font-semibold"
            linkClassName={`block border-b border-[#1c1714]/10 py-4 text-5xl ${serif} transition hover:text-[#b5532a]`}
            currentClassName="italic text-[#b5532a]"
            bottom={<p className="text-sm text-[#1c1714]/60">{info.phone} · Tue–Sun 10–20</p>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1c1714] text-[#f4efe8]">
      <div aria-hidden className="flex h-28 items-start gap-1 px-5 md:gap-2 md:px-10">
        {[...levels, ...shades.map(([, c]) => c)].map((c, i) => (
          <span key={i} className="h-full flex-1 [clip-path:polygon(0_0,100%_0,88%_100%,50%_92%,12%_100%)]" style={{ ...tress(c), height: `${60 + ((i * 37) % 40)}%` }} />
        ))}
      </div>
      <div className={`${wrap} pt-16 pb-10`}>
        <p className={`${serif} max-w-4xl text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.98]`}>
          Every bowl weighed. <em className="text-[#e08a55]">Every formula kept.</em>
        </p>
        <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className={`${label} text-[#e08a55]`}>The Lab</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{info.address}</p>
          </div>
          <div>
            <p className={`${label} text-[#e08a55]`}>Hours</p>
            {info.hours.map(([a, b]) => (
              <p key={a} className="mt-3 text-sm text-white/70">{a}<br />{b}</p>
            ))}
          </div>
          <div>
            <p className={`${label} text-[#e08a55]`}>Contact</p>
            <p className="mt-3 text-sm text-white/70">
              <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="hover:text-white">{info.phone}</a>
              <br />
              <a href={`mailto:${info.email}`} className="hover:text-white">{info.email}</a>
            </p>
          </div>
          <nav aria-label="Footer">
            <p className={`${label} text-[#e08a55]`}>Pages</p>
            <ul className="mt-3 grid grid-cols-2 gap-1 text-sm text-white/70">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-14 text-xs text-white/40">© 2026 {info.legalName}</p>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#b5532a] focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

function Cover({ kicker, title, italic, intro, photo, from, toC }: { kicker: string; title: string; italic: string; intro: string; photo?: PhotoData; from?: string; toC?: string }) {
  return (
    <section className="relative">
      <div className={`${wrap} grid items-center gap-12 pt-14 pb-20 md:pt-20 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-up ${label} text-[#b5532a]`}>{kicker}</p>
          <h1 className={`mt-6 ${serif} text-[clamp(3.2rem,8.2vw,7.6rem)] leading-[0.92]`}>
            <span className="ld-blur block">{title}</span>
            <em className="ld-blur block text-[#b5532a]" style={d(0.12)}>{italic}</em>
          </h1>
          <p className="ld-up mt-8 max-w-xl text-lg leading-relaxed text-[#1c1714]/70" style={d(0.25)}>{intro}</p>
          {from && toC && (
            <div className="ld-up mt-10 flex max-w-md items-center gap-4" style={d(0.35)}>
              <span className="text-xs font-semibold text-[#1c1714]/55">BEFORE</span>
              <span className="h-4 flex-1 rounded-full" style={{ background: `linear-gradient(90deg, ${from}, ${toC})` }} />
              <span className="text-xs font-semibold text-[#1c1714]/55">AFTER</span>
            </div>
          )}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.15)}>
            <div aria-hidden className="absolute -top-6 left-1/2 aspect-square w-[80%] -translate-x-1/2 rounded-full border-2 border-[#b5532a]/70" />
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="relative aspect-[4/5] rounded-[2rem]" />
          </div>
        )}
      </div>
    </section>
  );
}

function Heading({ kicker, children, className = "" }: { kicker: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${label} text-[#b5532a]`}>{kicker}</p>
      <h2 className={`sv-up mt-4 ${serif} text-5xl leading-[0.95] md:text-7xl`}>{children}</h2>
    </div>
  );
}

/** The shade rail: tresses hanging from a steel bar. */
function Rail() {
  return (
    <section className="py-20">
      <div className={wrap}>
        <div aria-hidden className="h-2 rounded-full bg-[linear-gradient(180deg,#e2dfdb,#8d8984)] shadow" />
        <ul className="sv-kids -mt-1 grid grid-cols-3 gap-4 px-2 sm:grid-cols-6 md:gap-8 md:px-8">
          {shades.map(([n, c], i) => (
            <li key={n} className="text-center">
              <Tress c={c} className="mx-auto h-56 w-14 md:h-72 md:w-20" style={{ animationDelay: `${i * -0.7}s` }} />
              <p className={`mt-4 ${serif} text-xl`}>{n}</p>
              <p className="text-xs text-[#1c1714]/50 uppercase">{c}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Lab() {
  return (
    <section className="py-24 md:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Heading kicker="Inside the lab">
            Four stations, <em className="text-[#b5532a]">one method.</em>
          </Heading>
          <ol className="mt-10 space-y-6">
            {spots.map((s) => (
              <li key={s.n} className="sv-up flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#1c1714] text-sm font-semibold text-white">{s.n}</span>
                <span>
                  <span className={`${serif} block text-2xl`}>{s.t}</span>
                  <span className="text-[#1c1714]/65">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="sv-scale relative lg:col-span-8">
          <Photo photo={p.about} sizes="(min-width:1024px) 60vw, 100vw" frameClassName="aspect-[4/3] rounded-[2rem]" />
          {spots.map((s) => (
            <span key={s.n} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <span className="absolute inset-0 animate-ping rounded-full bg-[#b5532a]/50" />
              <span className="relative grid size-10 place-items-center rounded-full bg-white text-sm font-semibold shadow-lg ring-4 ring-[#b5532a]/40">{s.n}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <Heading kicker="The colourists" className="max-w-3xl">
          Their signatures, <em className="text-[#b5532a]">in grams.</em>
        </Heading>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.n} className="sv-up group">
              <div className="relative overflow-hidden rounded-[2rem]">
                <Photo photo={p.team[i]} alt={`Portrait of ${m.n}`} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5]" className="transition duration-[1.2s] group-hover:scale-105" />
                <span className="absolute top-4 right-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold backdrop-blur">{m.y}</span>
              </div>
              <figcaption className="mt-5">
                <p className={`${serif} text-3xl`}>{m.n}</p>
                <p className="text-sm text-[#1c1714]/60">{m.r}</p>
                <p className="mt-3 inline-block rounded-md border border-dashed border-[#b5532a]/50 px-3 py-1.5 text-sm text-[#b5532a]">{m.f}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book({ preset }: { preset?: string }) {
  return (
    <section id="book" className="bg-[#ebe3d8] py-24 md:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Free for new guests · 20 minutes">
            Start with a <em className="text-[#b5532a]">strand test.</em>
          </Heading>
          <p className="sv-fade mt-6 max-w-sm leading-relaxed text-[#1c1714]/70">We read your undertone in daylight, test a strand 48 hours before colour, and write down your formula. Colour corrections start with a paid 45-minute consultation.</p>
          <div className="sv-fade mt-10 space-y-3 text-sm">
            <p className="flex gap-3"><Phone className="size-4 text-[#b5532a]" aria-hidden /> {info.phone}</p>
            <p className="flex gap-3"><Clock className="size-4 text-[#b5532a]" aria-hidden /> Tue–Sun 10:00–20:00 · Mon by appointment</p>
          </div>
        </div>
        <div className="sv-up rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-60px_rgb(28_23_20/0.6)] md:p-10 lg:col-span-6 lg:col-start-7">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "service", label: "Signature", type: "select", options: [...services.map((s) => s.name), "Not sure yet"], defaultValue: preset ?? "Not sure yet", required: true, half: true },
              { name: "history", label: "Your hair now", type: "select", options: ["Natural, never coloured", "Henna", "Box dye", "Salon colour", "Lightened or bleached"], required: true, half: true },
              { name: "date", label: "Preferred day", type: "date", required: true, half: true },
              { name: "time", label: "Preferred time", type: "time", half: true },
              { name: "notes", label: "Your goal, or a link to a reference photo", type: "textarea", rows: 3 },
            ]}
            submitLabel="Book my consultation"
            successTitle="Booked in."
            successMessage="We'll call to confirm and to schedule your strand test."
            inputClassName="w-full rounded-xl border border-[#1c1714]/15 bg-[#f4efe8] px-4 py-3 text-[#1c1714] outline-none transition focus:border-[#b5532a]"
            labelClassName="text-xs font-semibold text-[#1c1714]/70"
            buttonClassName="mt-2 w-full rounded-full bg-[#1c1714] px-6 py-4 font-semibold text-white transition hover:bg-[#b5532a]"
            successClassName={`py-10 text-center ${serif} text-4xl`}
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Home ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="relative">
        <div className={`${wrap} grid items-center gap-14 pt-12 pb-6 lg:grid-cols-12 lg:pt-16`}>
          <div className="lg:col-span-7">
            <p className={`ld-up ${label} text-[#b5532a]`}>Colour-only hair lab · Jubilee Hills, Hyderabad</p>
            <h1 className={`mt-6 ${serif} text-[clamp(3.6rem,9vw,8.8rem)] leading-[0.88]`}>
              <span className="ld-blur block">Colour,</span>
              <span className="ld-blur block" style={d(0.1)}>weighed to</span>
              <em className="ld-blur block text-[#b5532a]" style={d(0.2)}>the gram.</em>
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg leading-relaxed text-[#1c1714]/70" style={d(0.3)}>
              Coppers, lived-in blondes and glosses, formulated under daylight, weighed to 0.1 g and written into your file, so your colour is the same every visit.
            </p>
            <div className="ld-up mt-10 flex flex-wrap gap-3" style={d(0.4)}>
              <Link href={`${to.contact}#book`} className="inline-flex items-center gap-2 rounded-full bg-[#b5532a] px-7 py-4 font-semibold text-white transition hover:bg-[#1c1714]">
                Book a free consultation <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href={to.services} className="rounded-full border border-[#1c1714]/25 px-7 py-4 font-semibold transition hover:bg-white">The signatures</Link>
            </div>
          </div>
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.15)}>
            <div aria-hidden className="absolute -top-8 left-1/2 aspect-square w-[86%] -translate-x-1/2 rounded-full border-[3px] border-[#b5532a] shadow-[0_0_60px_rgb(181_83_42/0.35)]" />
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 36vw, 90vw" frameClassName="relative aspect-[4/5] rounded-[2rem]" />
            <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#1c1714]/50 uppercase">Today&apos;s bowl</p>
              <p className={`${serif} text-2xl`}>7.43 · 30.0 g</p>
            </div>
          </div>
        </div>
      </section>

      <Rail />

      <section className="py-24">
        <div className={wrap}>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <Heading kicker="The colour archive">
              Five signatures, <em className="text-[#b5532a]">on file.</em>
            </Heading>
            <p className="sv-fade max-w-xs text-sm text-[#1c1714]/60">Hover a chip to see the colour on real hair. Every chip opens its full formula.</p>
          </div>
          <div className="sv-kids grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((s) => (
              <Chip key={s.slug} s={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1c1714] py-24 text-[#f4efe8] md:py-32">
        <div className={wrap}>
          <p className={`sv-fade ${label} text-[#e08a55]`}>Reading the scale</p>
          <h2 className={`sv-up mt-4 max-w-3xl ${serif} text-5xl leading-[0.95] md:text-7xl`}>Level 1 is black. Level 10 is the palest blonde.</h2>
          <p className="sv-fade mt-6 max-w-xl text-white/65">Most Indian hair sits at level 2–4. Here is how far each signature lifts it, honestly.</p>
          <div className="mt-14 space-y-6">
            {services.map((s) => (
              <Link key={s.slug} href={to.service(s.slug)} className="sv-up group grid items-center gap-3 md:grid-cols-[14rem_1fr]">
                <span className={`${serif} text-2xl transition group-hover:text-[#e08a55]`}>{s.name}</span>
                <div className="grid h-8 grid-cols-10 gap-0.5">
                  {levels.map((c, i) => {
                    const on = s.lift[1] > 0 && i + 1 >= s.lift[0] && i + 1 <= s.lift[1];
                    return <span key={c} className={`rounded-[3px] transition ${on ? "" : "opacity-15"}`} style={{ background: c, boxShadow: on ? "inset 0 0 0 1px rgb(255 255 255 / .2)" : undefined }} />;
                  })}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Lab />
      <Team />

      <section className="pb-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {reviews.map((r) => (
            <figure key={r.n} className="sv-up flex gap-5 rounded-[2rem] bg-white p-7">
              <span aria-hidden className="w-6 shrink-0 rounded-b-full" style={tress(r.c)} />
              <div>
                <blockquote className={`${serif} text-2xl leading-snug`}>“{r.q}”</blockquote>
                <figcaption className="mt-5 text-sm text-[#1c1714]/60">{r.n} · {r.s}</figcaption>
              </div>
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
      <Cover kicker="The Lab" title="A salon that" italic="only does colour." intro="Nikita Varma opened Halo after fourteen years of fixing other salons' colour. No cuts, no facials: just colour, done like chemistry, with every formula kept on file." photo={p.tall} />
      <section className="pb-12">
        <div className={`${wrap} grid gap-5 sm:grid-cols-2 lg:grid-cols-4`}>
          {[["0.1 g", "Every bowl weighed"], ["6500K", "Daylight colour booth"], ["48 h", "Strand test before colour"], ["100%", "Formulas kept on file"]].map(([n, l]) => (
            <div key={l} className="sv-up rounded-[1.5rem] bg-white p-7">
              <p className={`${serif} text-5xl text-[#b5532a]`}>{n}</p>
              <p className="mt-2 text-[#1c1714]/70">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <Lab />
      <section className="py-24">
        <div className={`${wrap} grid gap-5 md:grid-cols-3`}>
          {[
            ["We test before we promise", "A strand test shows how your hair lifts. If it can't safely reach the shade you want, we'll say so, and plan the sessions it needs."],
            ["We write it down", "Your formula, timings and results go into your file, so any colourist here can repeat your colour exactly."],
            ["We protect the hair", "A bond builder goes into every colour bowl at no extra cost. Healthy hair holds colour better."],
          ].map(([t, b], i) => (
            <div key={t} className="sv-up rounded-[2rem] border border-[#1c1714]/10 p-8">
              <p className={`${serif} text-5xl text-[#b5532a]`}>0{i + 1}</p>
              <h3 className={`mt-4 ${serif} text-3xl`}>{t}</h3>
              <p className="mt-3 leading-relaxed text-[#1c1714]/70">{b}</p>
            </div>
          ))}
        </div>
      </section>
      <Team />
      <Book />
    </Page>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Signatures" title="Five colours," italic="fully documented." intro="How long each takes, how long it lasts, how far it lifts your hair, and the exact formula we start from." />
      <section className="pb-16">
        <div className={`${wrap} sv-kids grid gap-5 sm:grid-cols-2 lg:grid-cols-5`}>
          {services.map((s) => (
            <Chip key={s.slug} s={s} />
          ))}
        </div>
      </section>
      <section className="pb-24">
        <div className={wrap}>
          <div className="sv-up overflow-x-auto rounded-[2rem] bg-white">
            <table className="w-full min-w-[760px] text-left">
              <caption className="sr-only">Signatures compared by time, wear, lift and price</caption>
              <thead>
                <tr className="border-b border-[#1c1714]/10">
                  {["Code", "Signature", "Time", "Lasts", "Lift", "From"].map((h) => (
                    <th key={h} scope="col" className={`px-6 py-5 ${label} text-[#1c1714]/50`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug} className="border-b border-[#1c1714]/10 last:border-0 hover:bg-[#f4efe8]">
                    <td className="px-6 py-5 text-sm font-semibold text-[#b5532a]">{code(s)}</td>
                    <th scope="row" className="px-6 py-5 font-normal">
                      <Link href={to.service(s.slug)} className={`${serif} text-2xl hover:text-[#b5532a]`}>{s.name}</Link>
                    </th>
                    <td className="px-6 py-5 text-sm text-[#1c1714]/70">{s.time}</td>
                    <td className="px-6 py-5 text-sm text-[#1c1714]/70">{s.lasts}</td>
                    <td className="w-44 px-6 py-5"><Lift lift={s.lift} compact /></td>
                    <td className={`px-6 py-5 ${serif} text-2xl`}>{s.pr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Rail />
      <Book />
    </Page>
  );
}

/* ───────────────────────── Service detail ───────────────────────── */

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  const [a, ...b] = s.name.split(" ");
  return (
    <Page current="service">
      <Cover kicker={`${code(s)} · ${s.time} · ${s.pr}`} title={a} italic={b.join(" ") || "."} intro={s.d} photo={s.photo} from={s.from} toC={s.toC} />

      <section className="pb-24">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="text-sm text-[#1c1714]/55">
            <Link href={to.services} className="hover:text-[#b5532a]">Signatures</Link> / <span className="text-[#1c1714]">{s.name}</span>
          </nav>
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="sv-up rounded-[2rem] bg-white p-8 lg:col-span-7">
              <p className={`${label} text-[#1c1714]/50`}>Lift</p>
              <div className="mt-5"><Lift lift={s.lift} /></div>
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[#1c1714]/10 pt-6">
                <div>
                  <dt className={`${label} text-[#1c1714]/50`}>Time</dt>
                  <dd className={`mt-1 ${serif} text-3xl`}>{s.time}</dd>
                </div>
                <div>
                  <dt className={`${label} text-[#1c1714]/50`}>Lasts</dt>
                  <dd className={`mt-1 ${serif} text-3xl`}>{s.lasts}</dd>
                </div>
              </dl>
            </div>
            {/* The formula card */}
            <div className="sv-up overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_60px_-50px_rgb(28_23_20/0.7)] lg:col-span-5">
              <div className="flex h-24 items-end justify-between p-6 text-white" style={{ background: `linear-gradient(135deg, ${s.from}, ${s.toC})` }}>
                <p className={`${serif} text-3xl drop-shadow`}>Formula</p>
                <p className="text-xs font-semibold tracking-[0.2em] drop-shadow">{code(s)}</p>
              </div>
              <dl className="divide-y divide-dashed divide-[#1c1714]/15 px-6 py-2">
                {s.formula.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 py-3 text-sm">
                    <dt className="font-semibold text-[#1c1714]/55">{k}</dt>
                    <dd className="tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="px-6 pb-6 text-xs text-[#1c1714]/45">A starting formula. Yours is adjusted after your strand test and kept on file.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1c1714] py-24 text-[#f4efe8]">
        <div className={wrap}>
          <p className={`sv-fade ${label} text-[#e08a55]`}>In the chair</p>
          <h2 className={`sv-up mt-4 ${serif} text-5xl md:text-7xl`}>Step by step.</h2>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map(([t, body], i) => (
              <li key={t} className="sv-up border-t border-white/20 pt-6">
                <span className="block h-1.5 rounded-full" style={{ width: `${(i + 1) * 25}%`, background: `linear-gradient(90deg, ${s.from}, ${s.toC})` }} />
                <p className={`mt-6 ${serif} text-3xl`}>{t}</p>
                <p className="mt-2 text-white/65">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Keeping it">Upkeep.</Heading>
            <ol className="mt-10 border-l-2 border-[#b5532a]/30 pl-6">
              {s.upkeep.map(([w, t]) => (
                <li key={w} className="sv-up relative pb-8 last:pb-0">
                  <span className="absolute top-1.5 -left-[33px] size-4 rounded-full border-4 border-[#f4efe8] bg-[#b5532a]" />
                  <p className={`${label} text-[#b5532a]`}>{w}</p>
                  <p className={`mt-1 ${serif} text-2xl`}>{t}</p>
                </li>
              ))}
            </ol>
            <ul className="mt-10 space-y-2">
              {s.care.map((c) => (
                <li key={c} className="sv-up rounded-xl bg-white px-5 py-3.5">{c}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Heading kicker="Asked in the lab">Questions.</Heading>
            <Faq
              name={`hl-${s.slug}`}
              items={s.faq}
              className="mt-10 space-y-3"
              itemClassName="rounded-2xl bg-white px-6"
              summaryClassName={`py-5 ${serif} text-2xl`}
              answerClassName="pb-6 leading-relaxed text-[#1c1714]/70"
              icon={<Plus className="size-5 text-[#b5532a]" />}
            />
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className={wrap}>
          <p className={`sv-fade mb-8 ${label} text-[#b5532a]`}>More from the archive</p>
          <div className="sv-kids grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Chip key={o.slug} s={o} />
            ))}
          </div>
        </div>
      </section>

      <Book preset={s.name} />
    </Page>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Road No. 36 · Jubilee Hills" title="The copper" italic="door." intro="A white house with a copper door, two minutes from the Jubilee Hills check post. Free parking in the driveway." />
      <section className="pb-24">
        <div className={`${wrap} grid gap-5 md:grid-cols-3`}>
          {[
            { icon: MapPin, k: "The Lab", v: info.address, href: "https://maps.google.com/?q=Road+No.+36+Jubilee+Hills+Hyderabad", cta: "Directions" },
            { icon: Phone, k: "Call the lab", v: info.phone, href: `tel:${info.phone.replace(/\s/g, "")}`, cta: "Call" },
            { icon: Clock, k: "Hours", v: info.hours.map(([a, b]) => `${a}: ${b}`).join(" · "), href: "#book", cta: "Book a consultation" },
          ].map(({ icon: Icon, k, v, href, cta }, i) => (
            <div key={k} className="sv-up overflow-hidden rounded-[2rem] bg-white">
              <div className="h-2" style={{ background: shades[i * 2][1] }} />
              <div className="p-8">
                <Icon className="size-6 text-[#b5532a]" aria-hidden />
                <p className={`mt-6 ${label} text-[#1c1714]/50`}>{k}</p>
                <p className={`mt-2 ${serif} text-2xl leading-snug`}>{v}</p>
                <a href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#b5532a] hover:underline">{cta} <ArrowRight className="size-4" aria-hidden /></a>
              </div>
            </div>
          ))}
        </div>
        <div className={`${wrap} mt-10`}>
          <figure className="sv-scale overflow-hidden rounded-[2rem] bg-white">
            <svg viewBox="0 0 800 300" className="w-full" role="img" aria-label="Map: Halo Hair Lab on Road No. 36, Jubilee Hills, near the check post">
              <rect width="800" height="300" fill="#ebe3d8" />
              <path d="M0 200 C 250 180, 500 230, 800 190" stroke="#fff" strokeWidth="30" fill="none" />
              <path d="M220 0 C 240 120, 200 220, 260 300" stroke="#fff" strokeWidth="20" fill="none" />
              <circle cx="232" cy="190" r="22" fill="#fff" stroke="#1c1714" strokeOpacity=".2" />
              <text x="20" y="175" className="fill-[#1c1714]/50 text-[13px] font-semibold tracking-[0.2em] uppercase">Road No. 36</text>
              <text x="160" y="236" className="fill-[#1c1714]/50 text-[11px]">Check post</text>
              <g transform="translate(560 140)">
                <circle r="22" fill="none" stroke="#b5532a" strokeWidth="3" />
                <circle r="6" fill="#b5532a" />
              </g>
              <text x="596" y="138" className="fill-[#1c1714] font-dm-serif text-[24px]">Halo</text>
              <text x="596" y="158" className="fill-[#1c1714]/55 text-[12px]">copper door · parking</text>
            </svg>
          </figure>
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
      <Cover kicker="Questions" title="Before your" italic="first bowl." intro="Colour, booking and aftercare, answered plainly. Anything else, ask us at your free consultation." />
      <section className="pb-24">
        <div className={`${wrap} space-y-6`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k} className="sv-up grid gap-6 rounded-[2rem] bg-white p-6 md:grid-cols-[16rem_1fr] md:p-10">
              <div className="flex items-start gap-4">
                <Tress c={shades[i * 2][1]} className="h-24 w-8" />
                <h2 className={`${serif} text-4xl`}>{k}</h2>
              </div>
              <Faq
                name="hl-faq"
                items={items}
                itemClassName="border-b border-[#1c1714]/10 last:border-0"
                summaryClassName={`py-5 ${serif} text-2xl`}
                answerClassName="pb-5 leading-relaxed text-[#1c1714]/70"
                icon={<Plus className="size-5 text-[#b5532a]" />}
              />
            </div>
          ))}
        </div>
      </section>
      <Book />
    </Page>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

function Legal({ current, title, italic, sections }: { current: PageKey; title: string; italic: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} italic={italic} intro={`How ${info.legalName} handles your bookings, colour records, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "rounded-[1.5rem] bg-white p-6",
            tocTitle: `${label} text-[#b5532a]`,
            tocLink: "text-sm text-[#1c1714]/65 hover:text-[#b5532a] [&>span]:font-semibold [&>span]:text-[#b5532a]",
            section: "border-t border-[#1c1714]/10 py-10 first:border-0 first:pt-0",
            h2: `${serif} text-4xl`,
            num: "mr-3 text-[#b5532a]",
            p: "mt-4 leading-relaxed text-[#1c1714]/75",
            ul: "mt-4 space-y-2",
            li: "flex gap-3 leading-relaxed text-[#1c1714]/75 before:mt-2.5 before:size-1.5 before:shrink-0 before:rounded-full before:bg-[#b5532a] before:content-['']",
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
    privacy: () => <Legal current="privacy" title="Privacy" italic="policy." sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title="Terms &" italic="conditions." sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
