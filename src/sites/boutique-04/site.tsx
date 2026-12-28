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
import { faq, info, links, p, services, stylists, to, words, type Service } from "./data";

/*
 * Vivaah Bridal House, the website: "The Toran & the Invitation". The landing page is blush and gold arches; the
 * website is the wedding itself arriving at your door: a marigold toran sways across the top of every page, the home
 * page opens like an invitation envelope with a wax seal, each line of the bridal house is an insert card in the
 * suite, the timeline is a tear-off wedding calendar, and the booking form is the RSVP.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const serif = "font-newsreader";
const script = "font-caveat";
const small = "font-mulish text-[11px] font-extrabold tracking-[0.26em] uppercase";
const marigold = "#f29f05";
const leaf = "#5a6b2f";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Wedding pieces ───────────────────────── */

function Marigold({ size = 26, color = marigold }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 30 30" width={size} height={size} aria-hidden>
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="15" cy="7" rx="3.4" ry="6.5" fill={color} transform={`rotate(${i * 30} 15 15)`} opacity={i % 2 ? 0.85 : 1} />)}
      {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="15" cy="10" rx="2.4" ry="4.4" fill="#ffc53d" transform={`rotate(${i * 45 + 20} 15 15)`} />)}
      <circle cx="15" cy="15" r="3" fill="#d97a00" />
    </svg>
  );
}

/** A marigold toran: strings of flowers with mango leaves, swaying. */
function Toran({ n = 13, className = "" }: { n?: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none relative h-28 overflow-clip ${className}`}>
      <span className="absolute inset-x-0 top-0 h-2 bg-[#5a6b2f]" />
      <div className="absolute inset-x-0 top-1 flex justify-around">
        {Array.from({ length: n }, (_, i) => {
          const len = 2 + ((i * 5) % 3);
          return (
            <span key={i} className="vv-sway flex origin-top flex-col items-center" style={{ animationDelay: `${-(i % 5) * 0.6}s`, animationDuration: `${4 + (i % 3)}s` }}>
              <svg viewBox="0 0 20 30" className="h-6 w-4" aria-hidden><path d="M10 0 C2 8 2 22 10 30 C18 22 18 8 10 0Z" fill={leaf} /><path d="M10 2 V28" stroke="#3e4a1f" strokeWidth="1" /></svg>
              {Array.from({ length: len }, (_, k) => <span key={k} className="-mt-1.5"><Marigold size={22} color={k % 2 ? "#ffb703" : marigold} /></span>)}
              <span className="mt-0.5 size-2 rounded-full bg-[#c0262d]" />
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** A wax seal. */
function Seal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <path d="M40 4 C52 2 58 10 66 14 C74 20 78 30 76 40 C78 52 70 60 64 68 C56 76 46 78 38 76 C26 78 18 70 12 64 C4 56 2 46 4 38 C2 26 10 18 16 12 C24 4 32 6 40 4Z" fill="#9c1c2e" />
      <circle cx="40" cy="40" r="24" fill="none" stroke="#7a1222" strokeWidth="2" />
      <text x="40" y="49" textAnchor="middle" className="font-newsreader text-[26px] italic" fill="#f6d6b0">V</text>
    </svg>
  );
}

/** The home page's envelope, opening to reveal the invitation. */
function Envelope() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-lg [perspective:1400px]" role="img" aria-label="An invitation rising out of its envelope">
      <div className="absolute inset-x-0 bottom-0 h-[78%] rounded-[6px] bg-[#e9c79a] shadow-[0_40px_60px_-30px_rgb(58_31_26/0.6)]" />
      <div className="vv-card absolute inset-x-[7%] bottom-[8%] z-10 h-[88%] rounded-[4px] border border-[#c89b5a] bg-[#fffaf0] p-5 text-center shadow-[0_10px_30px_-10px_rgb(0_0_0/0.25)]">
        <div className="flex h-full flex-col items-center justify-center rounded-[2px] border border-[#c89b5a]/60 px-4">
          <Marigold size={30} />
          <p className={`${small} mt-3 text-[#c0262d]`}>Together with their families</p>
          <p className={`${script} mt-2 text-5xl leading-none text-[#3a1f1a] md:text-6xl`}>You &amp; Vivaah</p>
          <p className={`${serif} mt-3 text-base italic text-[#3a1f1a]/75`}>request the pleasure of your first fitting</p>
          <p className={`${small} mt-4 text-[#5a6b2f]`}>Road No. 10 · Banjara Hills</p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20 h-[78%] rounded-[6px] bg-[linear-gradient(160deg,#e2bb88,#d9ad75)] [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]" />
      <div className="vv-flap absolute inset-x-0 top-[22%] z-30 h-[55%] origin-top bg-[#d4a56c] [backface-visibility:hidden] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
      <Seal className="vv-seal absolute top-[62%] left-1/2 z-40 size-16 -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

/** An insert card from the invitation suite. */
function Insert({ s, className = "" }: { s: Service; className?: string }) {
  return (
    <Link href={to.service(s.slug)} className={`group relative block bg-[#fffaf0] p-3 shadow-[0_24px_40px_-28px_rgb(58_31_26/0.6)] transition hover:-translate-y-1 hover:rotate-0 ${className}`}>
      <div className="border border-[#c89b5a] p-1"><div className="border border-[#c89b5a]/50 p-4 text-center">
        <p className={`${script} text-3xl text-[#c0262d]`}>{s.insert}</p>
        <div className="mx-auto mt-3 max-w-[15rem] overflow-clip rounded-t-full"><Photo photo={s.photo} sizes="(min-width:1024px) 22vw, (min-width:640px) 40vw, 80vw" frameClassName="aspect-[4/5]" className="transition duration-700 group-hover:scale-105" /></div>
        <p className={`${serif} mt-4 text-3xl`}>{s.name}</p>
        <p className="mt-1 text-sm text-[#3a1f1a]/65">{s.line}</p>
        <p className={`${small} mt-4 text-[#5a6b2f]`}>{s.from}</p>
      </div></div>
    </Link>
  );
}

/** A tear-off wedding calendar. */
function Calendar({ months }: { months: [string, string][] }) {
  return (
    <ol className="sv-kids grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {months.map(([m, x], i) => (
        <li key={m} className="relative overflow-clip rounded-[6px] bg-[#fffaf0] shadow-[0_16px_30px_-22px_rgb(58_31_26/0.6)]">
          <div className="flex justify-center gap-6 bg-[#c0262d] py-1.5">{[0, 1].map((k) => <span key={k} className="size-2.5 rounded-full bg-[#fbf4e6]" />)}</div>
          <div className="p-5 text-center">
            <p className={`${small} text-[#3a1f1a]/50`}>Step {i + 1}</p>
            <p className={`${serif} mt-2 text-3xl`}>{m}</p>
            <p className="mt-3 text-sm text-[#3a1f1a]/70">{x}</p>
          </div>
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-2 bg-[radial-gradient(circle_at_6px_0,transparent_5px,#fbf4e6_5.5px)] bg-[size:12px_8px]" />
        </li>
      ))}
    </ol>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Vivaah Bridal House, home">
      <Marigold size={34} />
      <span className="leading-none">
        <span className={`${script} block text-[38px] leading-[0.8] ${light ? "text-[#fbf4e6]" : "text-[#c0262d]"}`}>Vivaah</span>
        <span className={`block text-[9.5px] font-extrabold tracking-[0.34em] ${light ? "text-[#f6d6b0]" : "text-[#3a1f1a]/60"}`}>BRIDAL HOUSE · HYDERABAD</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#c89b5a]/[calc(0.2+var(--sh)*0.4)] bg-[rgb(251_244_230/calc(0.82+var(--sh)*0.16))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[82px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 text-[15px] font-bold transition ${l.key === active ? "text-[#c0262d]" : "text-[#3a1f1a]/70 hover:text-[#3a1f1a]"}`}>
                {l.label}{l.key === active && <span aria-hidden className="absolute -bottom-3 left-1/2 -translate-x-1/2"><Marigold size={14} /></span>}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#rsvp`} className="hidden items-center gap-2 rounded-full bg-[#c0262d] px-5 py-3 text-[15px] font-bold text-[#fbf4e6] transition hover:bg-[#9c1c2e] sm:inline-flex">RSVP for a fitting</Link>
            <Menu
              id="vv-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<Marigold size={26} color="#ffb703" />}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#c0262d]"
              panelClassName="bg-[#fbf4e6] p-6 text-[#3a1f1a]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#c0262d] px-5 py-3 text-sm font-bold text-[#fbf4e6]"
              linkClassName="block border-b border-[#c89b5a]/40 py-4 font-newsreader text-4xl italic transition hover:text-[#c0262d]"
              currentClassName="text-[#c0262d]"
              bottom={<a href={tel} className="block rounded-full bg-[#5a6b2f] py-4 text-center font-bold text-[#fbf4e6]">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#3a1f1a] text-[#fbf4e6]">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] italic`}>For the day you&apos;ll<br /><span className="text-[#f29f05]">remember forever.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#f6d6b0]`}>The bridal house</p>
          <p className="mt-4 text-[#fbf4e6]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#fbf4e6]/80 hover:text-[#f29f05]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#fbf4e6]/80 hover:text-[#f29f05]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#f6d6b0]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#fbf4e6]/75 transition hover:text-[#f29f05]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#fbf4e6]/15 py-6 text-xs text-[#fbf4e6]/50`}>© 2026 {info.legalName} · Banjara Hills, Hyderabad</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#c0262d] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip"><Toran />{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, center, light }: { kicker: string; children: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`${script} text-3xl ${light ? "text-[#f29f05]" : "text-[#c0262d]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-1 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.02] ${light ? "text-[#fbf4e6]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-2 pb-16`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "mx-auto max-w-3xl text-center"}>
          <p className={`ld-fade ${script} text-3xl text-[#c0262d]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-2 text-[clamp(3rem,7.4vw,6.4rem)] leading-[0.98] break-words`} style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#3a1f1a]/75 ${photo ? "" : "mx-auto"}`} style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="rounded-t-full border border-[#c89b5a] p-2.5"><div className="overflow-clip rounded-t-full"><Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[3/4]" /></div></div>
            <Seal className="absolute -bottom-6 left-1/2 size-16 -translate-x-1/2" />
          </div>
        )}
      </div>
    </section>
  );
}

function Suite({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => <Insert key={s.slug} s={s} className={["-rotate-1", "rotate-1 lg:mt-10", "-rotate-[0.5deg]", "rotate-[0.5deg]", "-rotate-1 lg:mt-10"][i % 5]} />)}
    </div>
  );
}

function Rsvp({ preset }: { preset?: string }) {
  return (
    <section id="rsvp" className="scroll-mt-28 bg-[#c0262d] py-20 text-[#fbf4e6] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Kindly reply" light>A trousseau appointment.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#fbf4e6]/85">Complimentary, about two hours, in our private suite. Bring up to three family members; the chai and mithai are on us.</p>
          <div className="sv-up mt-10 flex items-center gap-4"><Seal className="size-20" /><p className={`${script} text-3xl text-[#f6d6b0]`}>We can&apos;t wait to meet you.</p></div>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rotate-1 bg-[#fffaf0] p-3 text-[#3a1f1a] shadow-[0_40px_60px_-30px_rgb(0_0_0/0.5)]">
            <div className="border border-[#c89b5a] p-6 md:p-10">
              <p className={`${script} text-center text-5xl text-[#c0262d]`}>RSVP</p>
              <p className={`${small} mt-1 text-center text-[#3a1f1a]/50`}>The favour of a reply</p>
              <div className="mt-8">
                <ContactForm
                  fields={[
                    { name: "name", label: "Bride's name", type: "text", required: true, half: true },
                    { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                    { name: "email", label: "Email", type: "email", required: true },
                    { name: "wedding", label: "Wedding date", type: "date", half: true },
                    { name: "functions", label: "Functions", type: "select", options: ["Wedding only", "Wedding + reception", "Full trousseau (4+ functions)"], half: true },
                    { name: "interest", label: "Most interested in", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                    { name: "budget", label: "Budget for bridal outfit", type: "select", options: ["₹2–4 lakh", "₹4–7 lakh", "₹7–12 lakh", "₹12 lakh+"], half: true },
                    { name: "vision", label: "Tell us your vision", type: "textarea", rows: 3 },
                  ]}
                  submitLabel="Joyfully accepts"
                  successTitle="Congratulations! 💛"
                  successMessage="Your stylist will call within 24 hours to plan your first visit."
                  labelClassName="text-[11px] font-extrabold tracking-[0.22em] uppercase text-[#3a1f1a]/55"
                  inputClassName="mt-1.5 w-full border-0 border-b border-[#c89b5a] bg-transparent px-0 py-3 outline-none transition focus:border-[#c0262d]"
                  buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#5a6b2f] px-6 py-4 font-bold text-[#fbf4e6] transition hover:bg-[#46541f]"
                  successClassName="p-8 text-center [&_h3]:font-newsreader [&_h3]:text-4xl [&_h3]:italic"
                />
              </div>
            </div>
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
      itemClassName="rounded-[4px] border border-[#c89b5a]/60 bg-[#fffaf0]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-newsreader text-xl"
      answerClassName="px-5 pb-5 leading-relaxed text-[#3a1f1a]/75"
      icon={<span className="transition group-open:rotate-90"><Marigold size={20} /></span>}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pb-20`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${script} text-3xl text-[#c0262d]`}>Bridal couture · Hyderabad</p>
            <h1 className={`ld-blur ${serif} mt-2 text-[clamp(3.4rem,8vw,7rem)] leading-[0.95]`} style={d(0.08)}>You&apos;re invited<br /><span className="italic text-[#c0262d]">to begin.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#3a1f1a]/75" style={d(0.2)}>Bridal lehengas, reception gowns and whole-family trousseaus, designed from your story and made by hand in Banjara Hills. Begin six to eight months before the wedding.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#rsvp`} className="inline-flex items-center gap-2 rounded-full bg-[#c0262d] px-7 py-4 font-bold text-[#fbf4e6] transition hover:bg-[#9c1c2e]">RSVP for a fitting <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-2 border-[#3a1f1a]/20 px-7 py-4 font-bold transition hover:bg-[#fffaf0]">The bridal house</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.1)}><Envelope /></div>
        </div>
      </section>

      <section className="bg-[#f4e6cc] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The invitation suite" center>Five cards, one wedding.</Heading>
          <div className="mt-16"><Suite /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Save the dates">Your bridal calendar.</Heading>
          <div className="mt-14"><Calendar months={services[0].months} /></div>
          <p className="sv-up mt-6 text-[#3a1f1a]/65">Wedding week: steamed, packed in muslin and delivered, with a draping artist on the morning.</p>
        </div>
      </section>

      <section className="bg-[#3a1f1a] py-20 text-[#fbf4e6] md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="sv-up mx-auto w-full max-w-sm lg:col-span-5"><div className="rounded-t-full border border-[#c89b5a] p-2.5"><div className="overflow-clip rounded-t-full"><Photo photo={p.gallery[3]} sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[3/4]" /></div></div></div>
          <div className="lg:col-span-7">
            <p className={`sv-up ${script} text-3xl text-[#f29f05]`}>From our brides</p>
            <blockquote className={`sv-up ${serif} mt-4 text-[clamp(1.8rem,3.2vw,2.8rem)] leading-snug italic`}>&ldquo;{words[0]}&rdquo;</blockquote>
            <p className="sv-up mt-6 text-[#fbf4e6]/65">{words[1]}</p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Your stylists" center>The hands behind the lehenga.</Heading>
          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {stylists.map((m, i) => (
              <figure key={m.n} className={`sv-up text-center ${i ? "sm:mt-12" : ""}`}>
                <div className="mx-auto max-w-sm rounded-t-full border border-[#c89b5a] p-2.5"><div className="overflow-clip rounded-t-full"><Photo photo={m.photo} sizes="(min-width:640px) 40vw, 85vw" frameClassName="aspect-[4/5]" /></div></div>
                <figcaption className="mt-5"><span className={`${serif} block text-3xl`}>{m.n}</span><span className={`${small} text-[#5a6b2f]`}>{m.r}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Rsvp />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Our story" title={<>A bridal house, <span className="italic text-[#c0262d]">not a showroom.</span></>} intro="Vivaah is a small bridal house on Road No. 10, Banjara Hills, where every lehenga starts with a conversation over chai. We take on a limited number of brides each season so each one gets three fittings and a stylist who knows her by name." photo={p.about} />
      <section className="bg-[#f4e6cc] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How we work">Five promises.</Heading>
          <ol className="sv-kids mt-12 grid gap-5 md:grid-cols-5">
            {[["We listen first", "Your nani's colours, your mother's jewellery, your ideas."], ["We sketch by hand", "With swatches and embroidery samples."], ["We fit three times", "Toile, embroidered, final."], ["We include alterations", "Every one, until the wedding day."], ["We come on the day", "A draping artist on the morning."]].map(([t, x], i) => (
              <li key={t} className="rounded-[4px] bg-[#fffaf0] p-6 text-center"><Marigold size={30} color={i % 2 ? "#ffb703" : marigold} /><p className={`${serif} mt-3 text-2xl`}>{t}</p><p className="mt-2 text-sm text-[#3a1f1a]/70">{x}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Your stylists" center>Who you&apos;ll meet.</Heading>
          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {stylists.map((m, i) => (
              <figure key={m.n} className={`sv-up text-center ${i ? "sm:mt-12" : ""}`}>
                <div className="mx-auto max-w-sm rounded-t-full border border-[#c89b5a] p-2.5"><div className="overflow-clip rounded-t-full"><Photo photo={m.photo} sizes="(min-width:640px) 40vw, 85vw" frameClassName="aspect-[4/5]" /></div></div>
                <figcaption className="mt-5"><span className={`${serif} block text-3xl`}>{m.n}</span><span className={`${small} text-[#5a6b2f]`}>{m.r}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#3a1f1a] py-20 text-[#fbf4e6] md:py-28">
        <div className={wrap}>
          <Heading kicker="Around the house" light>The bridal suite.</Heading>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[p.gallery[0], p.gallery[4], p.gallery[5], p.hero].map((ph, i) => (
              <div key={ph.src} className={`sv-up overflow-clip rounded-t-full ${i % 2 ? "md:mt-12" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 22vw, 45vw" frameClassName="aspect-[3/4]" /></div>
            ))}
          </div>
        </div>
      </section>
      <Rsvp />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The bridal house" title={<>Five cards, <span className="italic text-[#c0262d]">one wedding.</span></>} intro="Lehengas for the ceremony, gowns for the reception, jewellery to finish, styling for every function, and the groom and family coordinated to match." />
      <section className={`${wrap} pb-24`}><Suite /></section>
      <section className="bg-[#f4e6cc] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Save the dates">When to begin.</Heading>
          <div className="mt-14"><Calendar months={services[0].months} /></div>
        </div>
      </section>
      <Rsvp />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.insert} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap items-center gap-4" style={d(0.3)}>
          <span className={`${serif} rounded-full border border-[#c89b5a] bg-[#fffaf0] px-5 py-3 text-xl italic`}>{s.from}</span>
          <Link href={`${to.contact}#rsvp`} className="inline-flex items-center gap-2 rounded-full bg-[#c0262d] px-7 py-4 font-bold text-[#fbf4e6] transition hover:bg-[#9c1c2e]">RSVP <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#f4e6cc] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The details" center>On the card.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.details.map(([k, v]) => <div key={k} className="rounded-[4px] border border-[#c89b5a] bg-[#fffaf0] p-6 text-center"><dt className={`${small} text-[#c0262d]`}>{k}</dt><dd className={`${serif} mt-3 text-2xl`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Save the dates">The calendar.</Heading>
          <div className="mt-14"><Calendar months={s.months} /></div>
        </div>
      </section>
      <section className="bg-[#f4e6cc] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">Brides ask.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`vv-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="In the suite" center>Other cards.</Heading>
          <div className="mt-16"><Suite list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Rsvp preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit the house" title={<>Road No. 10, <span className="italic text-[#c0262d]">Banjara Hills.</span></>} intro="The bridal suite is by appointment, with seats for six and a pot of chai always on. RSVP below, call, or email your stylist." photo={p.tall} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[4px] border border-[#c89b5a] bg-[#fffaf0] p-7"><p className={`${small} text-[#c0262d]`}>The house</p><p className={`${serif} mt-3 text-2xl`}>{info.address}</p></div>
          <div className="rounded-[4px] bg-[#5a6b2f] p-7 text-[#fbf4e6]"><p className={`${small} text-[#f6d6b0]`}>Call or email</p><a href={tel} className={`${serif} mt-3 block text-3xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#fbf4e6]/80">{info.email}</a></div>
          <div className="rounded-[4px] border border-[#c89b5a] bg-[#fffaf0] p-7"><p className={`${small} text-[#c0262d]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#3a1f1a]/55">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Rsvp />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Brides <span className="italic text-[#c0262d]">ask.</span></>} intro="About appointments, pricing and payment, fittings and delivery." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><Marigold size={44} color={gi % 2 ? "#ffb703" : marigold} /><h2 className={`sv-up ${serif} mt-3 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`vv-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Rsvp />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles appointments, orders, your measurements and payments.`} />
      <section className={`${wrap} pb-24`}>
        <div className="bg-[#fffaf0] p-3"><div className="border border-[#c89b5a] p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[4px] bg-[#f4e6cc] p-5",
              tocTitle: `${small} text-[#c0262d]`,
              tocLink: "text-sm text-[#3a1f1a]/75 hover:text-[#c0262d]",
              section: "border-t border-[#c89b5a]/50 py-8 first:border-0 first:pt-0",
              h2: "font-newsreader text-3xl",
              num: "mr-3 italic text-[#c0262d]",
              p: "mt-4 leading-relaxed text-[#3a1f1a]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#3a1f1a]/80 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#f29f05] before:content-['']",
            }}
          />
        </div></div>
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic text-[#c0262d]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic text-[#c0262d]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
