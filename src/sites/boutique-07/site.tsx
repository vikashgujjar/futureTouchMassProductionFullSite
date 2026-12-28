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
import { care, faq, info, links, p, people, promises, services, to, type Service } from "./data";

/*
 * Kala Accessories, the website: "Under the Loupe". The landing page is an emerald vault and swaying gift gems; the
 * website is the jeweller's counter in daylight: on the home page a 10× loupe drifts over a ruby ring and shows its
 * detail magnified; every line of the shop is a ruby-velvet tray; a karat picker shows how much gold is really in
 * 18K, 22K and 24K, without any script; a sample grading report explains the four Cs; gold is stamped with hallmark
 * punches; and a private viewing is reserved like a tray being laid out.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const display = "font-italiana";
const small = "text-[11px] font-semibold tracking-[0.3em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Counter pieces ───────────────────────── */

/** A faceted gem, seen from above. */
function Gem({ size = 28, color = "#8e1630" }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden>
      <path d="M12 3h16l9 9v16l-9 9H12l-9-9V12Z" fill={color} />
      <path d="M14 10h12l4 4v12l-4 4H14l-4-4V14Z" fill="#fff" fillOpacity=".22" />
      <path d="M12 3l2 7M28 3l-2 7M37 12l-7 2M37 28l-7-2M28 37l-2-7M12 37l2-7M3 28l7-2M3 12l7 2" stroke="#fff" strokeOpacity=".35" strokeWidth="1" />
    </svg>
  );
}

/** The home page's hero: a loupe drifting over a ruby ring, showing it magnified. */
function Loupe() {
  const ring = p.gallery[3];
  return (
    <div className="kl-scan relative mx-auto aspect-[4/5] w-full max-w-md" role="img" aria-label="A jeweller's loupe moving over a ruby ring on weathered wood, magnifying the stone">
      <div className="absolute inset-0 overflow-clip rounded-[3px] shadow-[0_40px_70px_-40px_rgb(29_26_23/0.7)]">
        <Photo photo={ring} alt="" priority sizes="(min-width:1024px) 30rem, 90vw" frameClassName="absolute inset-0" />
        <span className="absolute inset-0 bg-[#1d1a17]/20" />
      </div>
      <div className="kl-lens absolute z-10 aspect-square w-[40%]">
        <div className="absolute inset-0 overflow-clip rounded-full ring-[10px] ring-[#b8892f] shadow-[0_20px_40px_-10px_rgb(0_0_0/0.6),inset_0_0_30px_rgb(0_0_0/0.4)]">
          <div className="kl-zoom absolute"><Photo photo={ring} alt="" priority sizes="(min-width:1024px) 30rem, 90vw" frameClassName="absolute inset-0" /></div>
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgb(255_255_255/0.35),transparent_40%)]" />
        </div>
        <span className="absolute -right-3 -bottom-3 rounded-full bg-[#1d1a17] px-2.5 py-1 text-[11px] font-bold text-[#f4f0ea]">10×</span>
      </div>
      <p className="absolute -bottom-5 -left-3 z-20 rotate-[-3deg] bg-[#f4f0ea] px-4 py-2.5 shadow-lg">
        <span className={`${small} block text-[9px] text-[#8e1630]`}>On the counter</span>
        <span className={`${display} block text-2xl`}>Ruby solitaire · ₹1,12,000</span>
      </p>
    </div>
  );
}

/** Choose a karat: radio buttons fill the bar with the real share of gold. */
function Karat() {
  const k: [string, string, string, string][] = [
    ["18", "750", "75% gold", "Harder; best for fine settings, chains and everyday wear."],
    ["22", "916", "91.6% gold", "Rich yellow and softer; the traditional choice for bridal sets."],
    ["24", "999", "99.9% gold", "Too soft for jewellery. We don't sell it; it's for coins and bars."],
  ];
  return (
    <div className="group grid items-center gap-10 lg:grid-cols-2">
      <fieldset>
        <legend className={`${small} text-[#8e1630]`}>Choose a karat</legend>
        <div className="mt-6 grid gap-3">
          {k.map(([kt, , share, text], i) => (
            <label key={kt} className="flex cursor-pointer items-start gap-4 rounded-[3px] border border-[#1d1a17]/15 bg-white/60 p-5 transition hover:border-[#1d1a17]/40 has-[:checked]:border-[#b8892f] has-[:checked]:bg-[#fbf3df] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#b8892f]">
              <input type="radio" name="kl-karat" id={`kl-${kt}`} defaultChecked={i === 1} className="mt-2 size-4 accent-[#b8892f]" />
              <span><span className={`${display} block text-3xl`}>{kt}K · <span className="text-[#b8892f]">{share}</span></span><span className="mt-1 block text-[#1d1a17]/65">{text}</span></span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="rounded-[3px] bg-[#1d1a17] p-8 text-[#f4f0ea] md:p-10">
        <p className={`${small} text-[#d9b56a]`}>Gold in every gram</p>
        <p className={`${display} mt-3 text-7xl md:text-8xl`}>
          <span className="hidden group-has-[#kl-18:checked]:inline">750</span>
          <span className="group-has-[#kl-18:checked]:hidden group-has-[#kl-24:checked]:hidden">916</span>
          <span className="hidden group-has-[#kl-24:checked]:inline">999</span>
          <span className="text-2xl text-[#f4f0ea]/55"> / 1000</span>
        </p>
        <div className="mt-8 h-6 overflow-clip rounded-full bg-[#f4f0ea]/10">
          <div className="h-full w-[91.6%] rounded-full bg-[linear-gradient(90deg,#8a6420,#e6c375,#b8892f)] transition-[width] duration-700 group-has-[#kl-18:checked]:w-[75%] group-has-[#kl-24:checked]:w-[99.9%]" />
        </div>
        <div className="mt-8 flex gap-3">
          {["750", "916", "999"].map((h) => <span key={h} className="rounded-[2px] border border-[#d9b56a]/50 px-3 py-1.5 font-mono text-sm text-[#d9b56a]">{h}</span>)}
        </div>
        <p className="mt-4 text-sm text-[#f4f0ea]/55">The number stamped inside the piece is its purity in parts per thousand.</p>
      </div>
    </div>
  );
}

/** A sample grading report, explaining the four Cs. */
function Report() {
  const rows: [string, string, string][] = [
    ["Carat", "0.52 ct", "Weight. One carat is 0.2 grams."],
    ["Colour", "F", "D is colourless; F is near it, and costs far less."],
    ["Clarity", "VS1", "Very slightly included: invisible without a loupe."],
    ["Cut", "Excellent", "How well the facets return light. The one we never compromise."],
  ];
  return (
    <div className="kl-guilloche rounded-[3px] p-2.5 shadow-[0_40px_60px_-40px_rgb(29_26_23/0.6)]">
      <div className="rounded-[2px] bg-[#fdfbf6] p-6 md:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1d1a17]/15 pb-5">
          <div><p className={`${small} text-[#8e1630]`}>Sample grading report</p><p className={`${display} mt-2 text-3xl`}>Round brilliant</p></div>
          <svg viewBox="0 0 80 80" className="size-20" aria-hidden>
            <path d="M24 4h32l20 20v32L56 76H24L4 56V24Z" fill="none" stroke="#1d1a17" strokeWidth="1.5" />
            <path d="M30 18h20l12 12v20L50 62H30L18 50V30Z" fill="none" stroke="#1d1a17" strokeWidth="1" />
            <path d="M24 4l6 14M56 4l-6 14M76 24l-14 6M76 56l-14-6M56 76l-6-14M24 76l6-14M4 56l14-6M4 24l14 6M30 18 40 40 50 18M62 30 40 40l22 20M50 62 40 40 30 62M18 50 40 40 18 30" stroke="#1d1a17" strokeOpacity=".5" strokeWidth=".8" fill="none" />
          </svg>
        </div>
        <dl className="sv-kids divide-y divide-[#1d1a17]/10">
          {rows.map(([k, v, x]) => (
            <div key={k} className="grid gap-1 py-4 sm:grid-cols-[8rem_7rem_1fr] sm:items-baseline sm:gap-4">
              <dt className={`${small} text-[#1d1a17]/55`}>{k}</dt>
              <dd className={`${display} text-3xl text-[#8e1630]`}>{v}</dd>
              <dd className="text-[15px] text-[#1d1a17]/70">{x}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** A ruby-velvet tray from the counter. */
function Tray({ s, className = "" }: { s: Service; className?: string }) {
  return (
    <Link href={to.service(s.slug)} className={`group block rounded-[4px] bg-[linear-gradient(145deg,#c9a35a,#8a6420)] p-2 shadow-[0_30px_40px_-28px_rgb(29_26_23/0.7)] transition hover:-translate-y-1 ${className}`}>
      <div className="kl-velvet grid grid-cols-[1fr_2fr_1fr] gap-2 rounded-[2px] p-3">
        {[0, 1].map((k) => <span key={k} className={`kl-slot rounded-[2px] ${k ? "col-start-3" : "col-start-1"} row-start-1 grid place-items-center`}><Gem size={20} color={k ? "#2b4f8f" : "#e6c375"} /></span>)}
        <div className="col-start-2 row-start-1 overflow-clip rounded-full ring-2 ring-[#3a0612]"><Photo photo={s.photo} sizes="(min-width:1024px) 14vw, (min-width:640px) 25vw, 50vw" frameClassName="aspect-square" className="transition duration-700 group-hover:scale-110" /></div>
      </div>
      <div className="px-3 pt-4 pb-3 text-[#1d1a17]">
        <p className={`${small} text-[#1d1a17]/60`}>{s.tray}</p>
        <p className={`${display} mt-1 text-[1.9rem] leading-tight`}>{s.name}</p>
        <p className="mt-1.5 text-[15px] text-[#1d1a17]/75">{s.line}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold">Open the tray <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
      </div>
    </Link>
  );
}

function Counter({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <Tray key={s.slug} s={s} />)}</div>;
}

/** Hallmark punches, stamped in a row. */
function Punches() {
  return (
    <ul className="sv-kids grid grid-cols-2 gap-4 sm:grid-cols-4">
      {promises.map(([big, text]) => (
        <li key={text} className="text-center">
          <span className={`${display} inline-block rounded-[3px] border-2 border-[#1d1a17] bg-[#efe6d4] px-4 py-2 text-3xl shadow-[inset_0_2px_4px_rgb(0_0_0/0.25)] md:text-4xl`}>{big}</span>
          <p className="mt-3 text-sm font-semibold text-[#1d1a17]/70">{text}</p>
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Kala Accessories, home">
      <Gem size={30} />
      <span className="leading-none">
        <span className={`${display} block text-[34px] leading-[0.9] ${light ? "text-[#f4f0ea]" : ""}`}>Kala</span>
        <span className={`block text-[9.5px] font-bold tracking-[0.34em] ${light ? "text-[#d9b56a]" : "text-[#1d1a17]/55"}`}>PARK STREET · KOLKATA</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#b8892f]/[calc(0.15+var(--sh)*0.35)] bg-[rgb(244_240_234/calc(0.82+var(--sh)*0.16))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[80px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`flex items-center gap-2 py-2 text-[15px] font-semibold transition ${l.key === active ? "text-[#8e1630]" : "text-[#1d1a17]/65 hover:text-[#1d1a17]"}`}>
                {l.key === active && <Gem size={12} />}{l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#viewing`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-full bg-[#1d1a17] px-5 py-3 text-[15px] font-semibold text-[#f4f0ea] transition hover:bg-[#8e1630] sm:inline-flex">Private viewing</Link>
            <Menu
              id="kl-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<Gem size={24} color="#e6c375" />}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#1d1a17]"
              panelClassName="bg-[#f4f0ea] p-6 text-[#1d1a17]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#1d1a17] px-5 py-3 text-sm font-semibold text-[#f4f0ea]"
              linkClassName="block border-b border-[#b8892f]/30 py-4 font-italiana text-4xl transition hover:text-[#8e1630]"
              currentClassName="text-[#8e1630]"
              bottom={<a href={tel} className="block rounded-full bg-[#8e1630] py-4 text-center font-semibold text-[#f4f0ea]">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1d1a17] text-[#f4f0ea]">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} mt-8 text-[clamp(2.4rem,5vw,4rem)] leading-[1.02]`}>Small things,<br /><span className="text-[#d9b56a]">kept forever.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#d9b56a]`}>The salon</p>
          <p className="mt-4 text-[#f4f0ea]/75">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f4f0ea]/75 hover:text-[#d9b56a]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block break-all text-[#f4f0ea]/75 hover:text-[#d9b56a]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#d9b56a]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f4f0ea]/70 transition hover:text-[#d9b56a]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#f4f0ea]/10 py-6 text-xs text-[#f4f0ea]/45`}>© 2026 {info.legalName} · Park Street, Kolkata</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#1d1a17] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} inline-flex items-center gap-2.5 ${light ? "text-[#d9b56a]" : "text-[#8e1630]"}`}><Gem size={14} color={light ? "#e6c375" : "#8e1630"} />{kicker}</p>
      <h2 className={`${display} mt-4 text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[1.02] ${light ? "text-[#f4f0ea]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#8e1630]`}>{kicker}</p>
          <h1 className={`ld-blur ${display} mt-4 text-[clamp(3.2rem,7.6vw,6.6rem)] leading-[0.98] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#1d1a17]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="rounded-[4px] bg-[linear-gradient(145deg,#c9a35a,#8a6420)] p-2"><div className="overflow-clip rounded-[2px]"><Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" /></div></div>
            <span className="absolute -top-4 -right-4"><Gem size={52} /></span>
          </div>
        )}
      </div>
    </section>
  );
}

function Viewing({ preset }: { preset?: string }) {
  return (
    <section id="viewing" className="kl-velvet scroll-mt-28 py-20 text-[#f4f0ea] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="By appointment" light>A tray, laid out for you.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f4f0ea]/80">A one-to-one hour in our Park Street salon, with champagne or chai. Tell us what you&apos;re looking for and we&apos;ll curate a tray before you arrive. It&apos;s free, and there&apos;s no obligation to buy.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-[#f4f0ea]/15 pb-2"><dt className="text-[#f4f0ea]/70">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[4px] bg-[linear-gradient(145deg,#c9a35a,#8a6420)] p-2 shadow-[0_40px_60px_-30px_rgb(0_0_0/0.6)]">
            <div className="rounded-[2px] bg-[#fdfbf6] p-6 text-[#1d1a17] md:p-10">
              <p className={`${small} text-[#8e1630]`}>Private viewing</p>
              <p className={`${display} mt-1 text-4xl`}>Reserve a tray</p>
              <div className="mt-8">
                <ContactForm
                  fields={[
                    { name: "name", label: "Name", type: "text", required: true, half: true },
                    { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                    { name: "email", label: "Email", type: "email" },
                    { name: "interest", label: "Interested in", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                    { name: "date", label: "Preferred date", type: "date", half: true },
                    { name: "note", label: "Who is it for? Any budget in mind?", type: "textarea", rows: 3 },
                  ]}
                  submitLabel="Reserve my viewing"
                  successTitle="Your tray is reserved ✨"
                  successMessage="We'll call to confirm, and curate a tray before you arrive."
                  labelClassName="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#1d1a17]/55"
                  inputClassName="mt-1.5 w-full border-0 border-b border-[#1d1a17]/25 bg-transparent px-0 py-3 outline-none transition focus:border-[#8e1630]"
                  buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#8e1630] px-6 py-4 font-semibold text-[#f4f0ea] transition hover:bg-[#6d0f24]"
                  successClassName="p-8 text-center [&_h3]:font-italiana [&_h3]:text-4xl"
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
      itemClassName="rounded-[3px] border border-[#b8892f]/35 bg-[#fdfbf6]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-italiana text-2xl"
      answerClassName="px-5 pb-5 leading-relaxed text-[#1d1a17]/75"
      icon={<span className="shrink-0 transition duration-500 group-open:rotate-[135deg]"><Gem size={20} color="#b8892f" /></span>}
    />
  );
}

function CareCards() {
  return (
    <ol className="sv-kids grid gap-5 md:grid-cols-3">
      {care.map(([t, x], i) => (
        <li key={t} className="rounded-[3px] border border-[#b8892f]/35 bg-[#fdfbf6] p-7">
          <p className={`${display} text-5xl text-[#b8892f]`}>{["I", "II", "III"][i]}</p>
          <p className={`${display} mt-3 text-3xl`}>{t}</p>
          <p className="mt-2 leading-relaxed text-[#1d1a17]/70">{x}</p>
        </li>
      ))}
    </ol>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-24 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade ${small} text-[#8e1630]`}>Fine jewellery &amp; leather · Park Street, Kolkata</p>
            <h1 className={`ld-blur ${display} mt-4 text-[clamp(3.4rem,8.6vw,7.6rem)] leading-[0.92]`} style={d(0.08)}>Look closer.<br /><span className="text-[#8e1630]">Then decide.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#1d1a17]/75" style={d(0.2)}>Polki, temple and contemporary gold alongside hand-stitched leather bags, chosen one piece at a time. We&apos;ll sit with you under the loupe and explain exactly what you&apos;re buying.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#viewing`} className="inline-flex items-center gap-2 rounded-full bg-[#1d1a17] px-7 py-4 font-semibold text-[#f4f0ea] transition hover:bg-[#8e1630]">Reserve a private viewing <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-2 border-[#1d1a17]/20 px-7 py-4 font-semibold transition hover:border-[#1d1a17]">Open the trays</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-5" style={d(0.1)}><Loupe /></div>
        </div>
      </section>

      <section className="bg-[#efe6d4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the counter">Five trays.</Heading>
          <div className="mt-14"><Counter /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Karat, explained">How much gold is in your gold?</Heading>
          <div className="mt-14"><Karat /></div>
        </div>
      </section>

      <section className="bg-[#efe6d4] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="The four Cs">Hallmarked. Certified. Explained.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#1d1a17]/75">Every diamond over 0.3 carat comes with an independent lab certificate. We read it with you, line by line, before you decide.</p>
          </div>
          <div className="sv-up lg:col-span-7"><Report /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Stamped on every piece" center>Our promises.</Heading>
          <div className="mt-14"><Punches /></div>
        </div>
      </section>

      <section className="bg-[#efe6d4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Caring for your pieces">Three habits.</Heading>
          <div className="mt-12"><CareCards /></div>
        </div>
      </section>

      <Viewing />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Our salon" title={<>A jewel box <span className="text-[#8e1630]">on Park Street.</span></>} intro="Kala is a small salon where every stone is chosen by hand and every piece is explained before it's sold. We keep a short counter on purpose: fewer pieces, each one we would wear ourselves." photo={p.gallery[0]} />
      <section className="bg-[#efe6d4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Behind the counter" center>Who you&apos;ll meet.</Heading>
          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {people.map(([n, r, ph], i) => (
              <figure key={n} className={`sv-up ${i ? "sm:mt-16" : ""}`}>
                <div className="rounded-[4px] bg-[linear-gradient(145deg,#c9a35a,#8a6420)] p-2"><div className="overflow-clip rounded-[2px]"><Photo photo={ph} sizes="(min-width:640px) 40vw, 90vw" frameClassName="aspect-[4/5]" /></div></div>
                <figcaption className="mt-5"><span className={`${display} block text-3xl`}>{n}</span><span className={`${small} text-[#8e1630]`}>{r}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Stamped on every piece" center>What we promise.</Heading>
          <div className="mt-14"><Punches /></div>
        </div>
      </section>
      <section className="bg-[#efe6d4] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5"><Heading kicker="The four Cs">We read the certificate with you.</Heading></div>
          <div className="sv-up lg:col-span-7"><Report /></div>
        </div>
      </section>
      <Viewing />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The trays" title={<>Everything <span className="text-[#8e1630]">on the counter.</span></>} intro="Engagement and bridal, everyday gold, hand-stitched leather, gifts, and the care that keeps it all looking new: five trays, each one curated piece by piece." />
      <section className={`${wrap} pb-24`}><Counter /></section>
      <section className="bg-[#efe6d4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Karat, explained">How much gold is in your gold?</Heading>
          <div className="mt-14"><Karat /></div>
        </div>
      </section>
      <Viewing />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.tray} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9" style={d(0.3)}>
          <Link href={`${to.contact}#viewing`} className="inline-flex items-center gap-2 rounded-full bg-[#1d1a17] px-7 py-4 font-semibold text-[#f4f0ea] transition hover:bg-[#8e1630]">Reserve a viewing <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#efe6d4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Stamped inside" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="rounded-[3px] border border-[#b8892f]/35 bg-[#fdfbf6] p-6 text-center"><dt className={`${small} text-[#8e1630]`}>{k}</dt><dd className={`${display} mt-3 text-[1.7rem] leading-tight`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      {s.pieces.length > 0 && (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="In the tray">On the counter now.</Heading>
            <ul className="sv-kids mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {s.pieces.map(([n, pr, ph]) => (
                <li key={n}>
                  <div className="kl-velvet rounded-[3px] p-4"><div className="overflow-clip rounded-[2px]"><Photo photo={ph} sizes="(min-width:1024px) 28vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-square" className="transition duration-700 hover:scale-105" /></div></div>
                  <div className="mt-4 flex items-baseline justify-between gap-3"><p className={`${display} text-2xl`}>{n}</p><p className="font-semibold text-[#8e1630]">{pr}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {s.slug === "care-and-resizing" && (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="At home">Three habits.</Heading>
            <div className="mt-12"><CareCards /></div>
          </div>
        </section>
      )}
      <section className="bg-[#efe6d4] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">People ask.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`kl-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the counter">Other trays.</Heading>
          <div className="mt-14"><Counter list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Viewing preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit the salon" title={<>22 Park Street, <span className="text-[#8e1630]">Kolkata.</span></>} intro="Walk in during opening hours, or reserve a private viewing and we'll have a tray ready for you, with champagne or chai." photo={p.hero} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[3px] border border-[#b8892f]/35 bg-[#fdfbf6] p-7"><p className={`${small} text-[#8e1630]`}>Address</p><p className={`${display} mt-3 text-3xl`}>{info.address}</p></div>
          <div className="rounded-[3px] bg-[#1d1a17] p-7 text-[#f4f0ea]"><p className={`${small} text-[#d9b56a]`}>Call or write</p><a href={tel} className={`${display} mt-3 block text-3xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#f4f0ea]/75">{info.email}</a></div>
          <div className="rounded-[3px] border border-[#b8892f]/35 bg-[#fdfbf6] p-7"><p className={`${small} text-[#8e1630]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#1d1a17]/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Viewing />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Before you <span className="text-[#8e1630]">buy.</span></>} intro="About gold and stones, exchanges, returns and buy-back, and viewings and delivery." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><Gem size={44} color={["#8e1630", "#b8892f", "#2b4f8f"][gi]} /><h2 className={`sv-up ${display} mt-4 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`kl-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Viewing />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles viewings, purchases, custom orders and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="kl-guilloche rounded-[3px] p-2.5">
          <div className="rounded-[2px] bg-[#fdfbf6] p-6 md:p-12">
            <LegalArticle
              sections={sections}
              c={{
                toc: "rounded-[3px] bg-[#efe6d4] p-5",
                tocTitle: `${small} text-[#8e1630]`,
                tocLink: "text-sm text-[#1d1a17]/75 hover:text-[#8e1630]",
                section: "border-t border-[#b8892f]/25 py-8 first:border-0 first:pt-0",
                h2: "font-italiana text-3xl",
                num: "mr-3 text-[#b8892f]",
                p: "mt-4 leading-relaxed text-[#1d1a17]/80",
                ul: "mt-4 space-y-2",
                li: "flex gap-3 leading-relaxed text-[#1d1a17]/80 before:mt-2 before:size-2 before:shrink-0 before:rotate-45 before:bg-[#8e1630] before:content-['']",
              }}
            />
          </div>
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#8e1630]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#8e1630]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
