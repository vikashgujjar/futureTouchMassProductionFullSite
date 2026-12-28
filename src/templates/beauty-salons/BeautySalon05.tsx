import Link from "next/link";
import { ArrowUpRight, Sparkles, Star, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tilt } from "@/components/animations/Motion";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import { sitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
/* Glow Theory — "Gen-Z Pop": neo-brutalist stickers, lilac & acid lime. */

export const p = getPhotos("beauty-salon-05");
export const to = sitePaths("beauty-salon-05");
const ink = "#1b1530";
export const card = "border-2 border-[#1b1530] shadow-[6px_6px_0_#1b1530]";

export const info: SiteInfo = {
  business: "Glow Theory",
  legalName: "Glow Theory Beauty Bar LLP",
  industry: "beauty-salons",
  address: "Shop 7, Linking Road, Khar West, Mumbai 400052",
  city: "Mumbai",
  phone: "+91 99300 11223",
  email: "hey@glowtheory.in",
  hours: [["Every day", "11:00 – 22:00"]],
  updated: "1 December 2026",
  deposit: "We don't take deposits for regular services. Glow Club is billed monthly and can be cancelled any time before the next billing date.",
};

export const links = [
  { label: "Menu", href: to.services, key: "services" },
  { label: "Lore", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "DM us", href: to.contact, key: "contact" },
];

export const hits = [
  { slug: "glass-skin-facial", name: "Glass Skin Facial", price: "₹2,999", tag: "Bestseller", photo: p.s.skin, rot: "-rotate-2" },
  { slug: "copper-glow-colour", name: "Copper Glow Colour", price: "₹3,499", tag: "Trending", photo: p.s.color, rot: "rotate-2" },
  { slug: "chrome-nails", name: "Chrome Nails", price: "₹1,499", tag: "New", photo: p.s.nails, rot: "-rotate-1" },
  { slug: "wolf-cut", name: "Wolf Cut", price: "₹1,299", tag: "Viral", photo: p.s.hair, rot: "rotate-1" },
];

export function Header({ current = "home" }: { current?: PageKey }) {
  return (
    <header className="sticky top-0 z-40 bg-[#e9e1ff] px-4 py-3 font-outfit">
      <div className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl bg-white px-4 py-2 ${card}`}>
        <Link href={to.home} className="-rotate-3 rounded-lg bg-[#d4ff4f] px-3 py-1 font-unbounded text-sm font-black text-[#1b1530]">
          GLOW THEORY✦
        </Link>
        <nav aria-label="Primary" className="hidden gap-2 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.key === current ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold text-[#1b1530] transition hover:bg-[#e9e1ff] ${l.key === current ? "bg-[#d4ff4f] ring-2 ring-[#1b1530]" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#book`} className="hidden rounded-xl border-2 border-[#1b1530] bg-[#1b1530] px-4 py-2 text-sm font-bold text-[#d4ff4f] transition hover:-translate-y-0.5 sm:inline-block">
            Book now
          </Link>
          <MobileMenu
            links={[{ label: "Home", href: to.home, key: "home" }, ...links].map((l) => ({ ...l, current: l.key === current }))}
            variant="drawer"
            buttonClassName="text-[#1b1530]"
            panelClassName="bg-[#d4ff4f] text-[#1b1530] border-l-2 border-[#1b1530]"
            linkClassName="font-unbounded text-3xl font-black"
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#e9e1ff] text-[#1b1530]">
      <div className="fx-aurora" style={vars({ "--c1": "#b79cff", "--c2": "#d4ff4f", "--c3": "#ff9ad5" })} aria-hidden />
      <div className="relative mx-auto max-w-[1400px] px-4 pt-10 pb-10">
        <h1 aria-label="Glow up" className="relative text-center font-unbounded text-[clamp(4rem,20.5vw,20rem)] leading-[0.78] font-black tracking-[-0.06em]">
          <Reveal variant="rotate" as="span" className="block">GLOW</Reveal>
          <Reveal variant="rotate" as="span" delay={0.1} className="flex justify-center gap-[50vw] md:gap-[26rem]"><span>U</span><span>P</span></Reveal>
        </h1>
        <div className="relative z-10 mx-auto -mt-[21vw] w-[min(48vw,24rem)] md:-mt-[17vw]">
          <Reveal variant="scale" delay={0.15}>
            <Photo photo={p.hero} priority sizes="(min-width:768px) 390px, 62vw" frameClassName={`aspect-[4/5] rotate-3 rounded-[2.5rem] ${card}`} />
          </Reveal>
          {/* sticker sheet */}
          <span className="absolute -top-6 -left-10 inline-block -rotate-12 rounded-2xl border-2 border-[#1b1530] bg-[#d4ff4f] px-4 py-1 font-unbounded text-4xl font-black shadow-[5px_5px_0_#1b1530] transition hover:rotate-6 md:-left-24 md:text-6xl">IRL</span>
          <div className="fx-bob absolute -right-16 bottom-4 w-28 md:-right-40 md:w-52">
            <Photo photo={p.tall} sizes="210px" frameClassName={`aspect-square rounded-full ${card}`} />
          </div>
          <span className={`fx-bob absolute top-1/3 -right-14 flex items-center gap-1 rounded-full bg-white px-3 py-2 font-outfit text-xs font-bold md:-right-44 md:text-sm ${card}`} style={vars({ "--fx-t": "4s" })}>
            <Star className="size-4 fill-[#1b1530]" aria-hidden /> 4.9 · 2.3k reviews
          </span>
          <span className={`fx-bob absolute bottom-14 -left-14 flex items-center gap-1 rounded-xl bg-[#ff9ad5] px-3 py-2 font-outfit text-xs font-bold md:-left-44 md:text-sm ${card}`} style={vars({ "--fx-t": "3.4s", "--fx-y": "12px" })}>
            <Zap className="size-4" aria-hidden /> NEW: glass skin
          </span>
          <svg viewBox="0 0 100 100" className="fx-orbit absolute -bottom-10 left-1/4 hidden size-24 md:-left-32 md:-bottom-16 md:block md:size-36" aria-hidden>
            <path d="M50 2 59 36 91 18 68 46 98 58 64 61 74 95 50 69 26 95 36 61 2 58 32 46 9 18 41 36Z" fill="#b79cff" stroke="#1b1530" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="relative z-10 mt-14 flex flex-col items-center gap-6 text-center font-outfit md:flex-row md:justify-between md:text-left">
          <p className="max-w-md text-lg">
            Hair, skin and nails for people who screenshot everything. Walk-ins welcome, vibes guaranteed, ring light
            included.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#book" className={`rounded-2xl bg-[#d4ff4f] px-6 py-4 font-bold transition hover:-translate-y-1 ${card}`}>Book your glow ✦</a>
            <a href="#menu" className={`rounded-2xl bg-white px-6 py-4 font-bold transition hover:-translate-y-1 ${card}`}>See the menu</a>
          </div>
        </div>
      </div>
      <Marquee className="-rotate-1 border-y-2 border-[#1b1530] bg-[#1b1530] py-3 text-[#d4ff4f]" speed={22}>
        {["NO JUDGEMENT", "✦", "WALK-INS WELCOME", "✦", "OPEN TILL 10PM", "✦", "STUDENT PRICING", "✦", "PET FRIENDLY", "✦"].map((t, i) => (
          <span key={i} className="mx-4 font-unbounded text-lg font-black">{t}</span>
        ))}
      </Marquee>
    </section>
  );
}

function Hits() {
  return (
    <section className="bg-[#e9e1ff] px-4 py-24 text-[#1b1530]">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 font-unbounded text-4xl font-black md:text-6xl">
          The hits <Sparkles className="inline size-10" aria-hidden />
        </h2>
        <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {hits.map((h) => (
            <StaggerItem key={h.name} variant="rotate">
              <Link href={to.service(h.slug)} className="block rounded-3xl">
              <Tilt className={`${h.rot} rounded-3xl bg-white p-3 ${card}`}>
                <div className="relative">
                  <Photo photo={h.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-square rounded-2xl" />
                  <span className="absolute top-3 left-3 rounded-full bg-[#d4ff4f] px-3 py-1 font-outfit text-xs font-bold">{h.tag}</span>
                </div>
                <div className="flex items-center justify-between p-3 font-outfit">
                  <h3 className="font-bold">{h.name}</h3>
                  <span className="rounded-lg bg-[#1b1530] px-2 py-1 text-sm font-bold text-[#d4ff4f]">{h.price}</span>
                </div>
              </Tilt>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Menu() {
  const list = (items: [string, string][]) => (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map(([n, pr]) => (
        <li key={n} className={`flex items-center justify-between rounded-2xl bg-white px-5 py-4 font-outfit font-semibold ${card}`}>
          {n} <span className="font-unbounded text-sm">{pr}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section id="menu" className="bg-[#d4ff4f] px-4 py-24 text-[#1b1530]">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 font-unbounded text-4xl font-black md:text-6xl">Menu of moods</h2>
        <Tabs
          tabs={[
            { label: "Hair", content: list([["Wolf / butterfly cut", "₹1,299"], ["Copper glow colour", "₹3,499"], ["Money piece", "₹1,999"], ["Silk press", "₹1,799"], ["Bubble braids", "₹999"], ["Scalp detox", "₹899"]]) },
            { label: "Face", content: list([["Glass skin facial", "₹2,999"], ["Brow lamination", "₹1,499"], ["Lash lift & tint", "₹1,799"], ["Event glam", "₹2,499"], ["Hydra-dermabrasion", "₹3,999"], ["Blackhead SOS", "₹999"]]) },
            { label: "Nails", content: list([["Chrome nails", "₹1,499"], ["Gel extensions", "₹1,999"], ["3D nail art (per nail)", "₹199"], ["Builder gel overlay", "₹1,299"], ["Spa pedicure", "₹1,199"], ["Removal & repair", "₹499"]]) },
          ]}
          listClassName="mb-8"
          tabClassName="rounded-2xl border-2 border-[#1b1530] px-6 py-3 font-unbounded text-sm font-black"
          activeClassName="text-[#d4ff4f]"
          indicatorClassName="rounded-[14px] bg-[#1b1530]"
        />
      </div>
    </section>
  );
}

function Club() {
  return (
    <section id="club" className="bg-[#1b1530] px-4 py-24 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <Reveal>
          <h2 className="font-unbounded text-4xl font-black md:text-6xl">
            Join the <span className="text-[#d4ff4f]">Glow Club</span>
          </h2>
          <ul className="mt-8 space-y-3 font-outfit text-lg">
            {["15% off every visit", "Free birthday blowout", "Priority weekend slots", "Members-only nail drops"].map((x) => (
              <li key={x} className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-full bg-[#d4ff4f] text-sm font-black text-[#1b1530]">✓</span> {x}
              </li>
            ))}
          </ul>
          <a href="#book" className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-[#d4ff4f] px-6 py-4 font-outfit font-bold text-[#1b1530]">
            Join for ₹499/month <ArrowUpRight className="size-5" aria-hidden />
          </a>
        </Reveal>
        <Tilt>
          <div className="fx-sheen relative aspect-[1.6/1] overflow-hidden rounded-3xl border-2 border-white/20 bg-gradient-to-br from-[#b79cff] via-[#e9e1ff] to-[#d4ff4f] p-8 text-[#1b1530] shadow-2xl">
            <p className="font-unbounded text-lg font-black">GLOW THEORY✦</p>
            <p className="absolute bottom-8 left-8 font-outfit text-sm font-semibold">MEMBER · since 2026</p>
            <p className="absolute right-8 bottom-8 font-unbounded text-3xl font-black">CLUB</p>
            <span className="absolute -top-10 -right-10 size-40 rounded-full bg-white/40 blur-2xl" aria-hidden />
          </div>
        </Tilt>
      </div>
    </section>
  );
}

function Wall() {
  const rot = ["rotate-2", "-rotate-3", "rotate-1", "-rotate-2", "rotate-3", "-rotate-1"];
  return (
    <section id="wall" className="bg-[#e9e1ff] px-4 py-24 text-[#1b1530]">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center font-unbounded text-4xl font-black md:text-5xl">#GlowTheoryWall</h2>
        <Stagger className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {p.gallery.map((g, i) => (
            <StaggerItem key={g.id || i} variant="scale" className={`${rot[i]} bg-white p-3 pb-10 transition hover:rotate-0 ${card}`}>
              <Photo photo={g} sizes="(min-width:768px) 30vw, 50vw" frameClassName="aspect-square" />
              <p className="mt-3 text-center font-outfit text-sm font-semibold">@{["tanvi.glows", "its.riaaa", "kavyaxo", "mehak.mua", "nailsbyzoya", "arjun.cuts"][i]}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#e9e1ff] px-4 pb-24">
      <div className={`mx-auto max-w-3xl rounded-[2rem] bg-white p-8 md:p-12 ${card}`}>
        <h2 className="font-unbounded text-3xl font-black text-[#1b1530] md:text-5xl">Lock in your glow</h2>
        <ContactForm
          className="mt-8 font-outfit text-[#1b1530]"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "insta", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "What are we doing?", type: "select", options: hits.map((h) => h.name).concat("Surprise me"), required: true, half: true },
            { name: "date", label: "When?", type: "date", required: true, half: true },
          ]}
          labelClassName="font-bold"
          inputClassName="rounded-xl border-2 border-[#1b1530] px-4 py-3 focus:bg-[#e9e1ff]"
          buttonClassName={`rounded-2xl bg-[#d4ff4f] px-8 py-4 font-bold ${card}`}
          submitLabel="Book it ✦"
          successTitle="You're booked, bestie ✦"
          successMessage="Check WhatsApp for your confirmation and a 10% first-visit code."
        />
      </div>
    </section>
  );
}

function Reviews() {
  const r = [
    { t: "my brows have never been this even. i'm obsessed", n: "tanvi.k", bg: "bg-[#d4ff4f]", me: false },
    { t: "ok but show us", n: "glow theory", bg: "bg-white", me: true },
    { t: "glass skin facial = actual glass skin. booked again on the spot", n: "meher_", bg: "bg-[#b79cff]", me: false },
    { t: "fun playlist, zero judgement, and they fixed my DIY bleach", n: "arjun.v", bg: "bg-[#ff9ad5]", me: false },
    { t: "we don't talk about the DIY bleach", n: "glow theory", bg: "bg-white", me: true },
    { t: "lash lift lasted 7 weeks. SEVEN.", n: "riyaaa", bg: "bg-[#d4ff4f]", me: false },
  ];
  return (
    <section id="reviews" className="overflow-clip bg-[#1b1530] px-4 py-24 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div>
          <h2 className="font-unbounded text-4xl leading-[0.95] font-black md:text-7xl">
            the <span className="text-[#d4ff4f]">group chat</span> is talking
          </h2>
          <p className="mt-6 max-w-sm font-outfit text-lg text-white/70">4.9 ★ from 2,300+ glow-ups. no bots, we checked.</p>
        </div>
        <div className="mx-auto w-full max-w-sm rotate-2 rounded-[3rem] border-4 border-white/90 bg-[#2a2147] p-4 shadow-[16px_16px_0_#d4ff4f]">
          <p className="mx-auto mb-5 w-fit rounded-full bg-black/40 px-5 py-1.5 font-outfit text-xs font-semibold">glow-ups only ✦ 2,341 members</p>
          <Stagger stagger={0.28} className="space-y-3 font-outfit">
            {r.map((x) => (
              <StaggerItem key={x.t} variant="scale" className={`w-fit max-w-[84%] ${x.me ? "ml-auto" : ""}`}>
                <p className={`mb-1 px-3 text-[11px] text-white/60 ${x.me ? "text-right" : ""}`}>{x.n}</p>
                <p className={`rounded-3xl px-4 py-2.5 text-[15px] leading-snug font-semibold text-[#1b1530] ${x.bg} ${x.me ? "rounded-br-md" : "rounded-bl-md"}`}>{x.t}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-4 flex w-fit gap-1.5 rounded-full bg-white/15 px-4 py-3" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span key={i} className="fx-bob size-2 rounded-full bg-white" style={vars({ "--fx-t": "0.5s", "--fx-y": "-5px", "--fx-d": `${i * 0.15}s` })} />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-gradient-to-br from-[#b79cff] via-[#e9e1ff] to-[#d4ff4f] px-4 pt-16 pb-8 font-outfit text-[#1b1530]">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <p className="font-semibold">
          Shop 7, Linking Road
          <br />
          Khar West, Mumbai 400052
        </p>
        <p className="font-semibold">
          Every day, 11am – 10pm
          <br />
          <a href="tel:+919930011223" className="underline">+91 99300 11223</a>
        </p>
        <nav aria-label="Footer" className="flex gap-4 font-semibold md:justify-end">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <p aria-hidden className="mt-12 text-center font-unbounded text-[15vw] leading-none font-black text-[#1b1530]" style={{ WebkitTextStroke: `2px ${ink}`, color: "transparent" }}>
        GLOW✦
      </p>
      <p className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-center text-xs font-semibold">
        <span>© 2026 Glow Theory Beauty Bar</span>
        <Link href={to.privacy} className="underline-offset-4 hover:underline">Privacy policy</Link>
        <Link href={to.terms} className="underline-offset-4 hover:underline">Terms &amp; conditions</Link>
      </p>
    </footer>
  );
}

export default function BeautySalon05() {
  return (
    <div className="bg-[#e9e1ff]">
      <Header />
      <main>
        <Hero />
        <Hits />
        <Menu />
        <Club />
        <Wall />
        <Reviews />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
