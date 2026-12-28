import { Boxes, CreditCard, Headset, Phone, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { BulkCatalog } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
/* Metro Wholesale Supplies — "Catalog Wholesale": white, signal red, dense catalogue table with tier pricing. Work Sans. */

const p = getPhotos("b2b-09");

const bars = [5, 2, 3, 1, 6, 2, 1, 4, 2, 5, 1, 3, 2, 6, 1, 2, 4, 1, 3, 5, 2, 1, 6, 3, 1, 2, 5, 2, 4, 1, 3, 1, 5, 2, 2, 6, 1, 3, 4, 2, 1, 5, 3, 2];
const links = [
  { label: "Catalogue", href: "#catalogue" },
  { label: "Categories", href: "#categories" },
  { label: "Why Metro", href: "#why" },
  { label: "Open account", href: "#account" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white font-work-sans shadow-sm">
      <div className="bg-[#1b1b1b] px-5 py-2 text-center text-xs text-white md:px-10">Free delivery on orders above ₹15,000 in Delhi NCR · 30-day credit for verified businesses</div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-10">
        <a href="#top" className="flex items-baseline gap-1 text-2xl font-extrabold text-[#1b1b1b]"><span className="bg-[#d62828] px-2 text-white">METRO</span> wholesale</a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#1b1b1b]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#d62828]">{l.label}</a>)}
          <a href="tel:+911141205500" className="flex items-center gap-1.5 text-[#d62828]"><Phone className="size-4" aria-hidden /> 011 4120 5500</a>
          <a href="#account" className="bg-[#d62828] px-5 py-2.5 text-white hover:bg-[#1b1b1b]">Open account</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#1b1b1b]" panelClassName="bg-white text-[#1b1b1b] shadow-lg" linkClassName="text-xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white font-work-sans text-[#1b1b1b]">
      <div className="mx-auto max-w-[100rem] px-5 pt-10 md:px-10 md:pt-14">
        <h1 className="text-[clamp(2.8rem,8.3vw,8.8rem)] leading-[0.88] font-extrabold tracking-[-0.06em]">Everything your business runs on, <span className="text-[#d62828]">at wholesale prices.</span></h1>
        <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="max-w-xl text-xl font-medium md:text-2xl">Safety gear, packaging, housekeeping, tools and office supplies for factories, warehouses and offices. Prices drop automatically at 50 and 200 units.</p>
            <div className="mt-8 flex flex-wrap gap-3 text-lg font-bold">
              <a href="#catalogue" className="bg-[#d62828] px-7 py-5 text-white hover:bg-[#1b1b1b]">Browse catalogue</a>
              <a href="#account" className="border-[3px] border-[#1b1b1b] px-7 py-5 hover:bg-[#1b1b1b] hover:text-white">Open a credit account</a>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden"><Photo photo={p.gallery[0]} priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </div>
      </div>
      {/* the whole catalogue on one barcode, being scanned */}
      <div className="relative mt-10 px-5 md:px-10">
        <div className="relative mx-auto max-w-[100rem]">
          <div className="flex h-44 items-stretch justify-between md:h-72" aria-hidden>
            {bars.map((w, i) => <span key={i} className={`origin-top animate-[bar-in_0.7s_cubic-bezier(0.16,1,0.3,1)_both] bg-[#1b1b1b] ${i > 26 ? "max-md:hidden" : ""}`} style={{ width: `${w * 0.33}%`, animationDelay: `${i * 0.018}s` }} />)}
          </div>
          <span className="absolute inset-x-0 top-0 h-1.5 animate-[laser_3.4s_ease-in-out_infinite_alternate] bg-[#ff1e1e] shadow-[0_0_24px_6px_#ff1e1e]" aria-hidden />
          <p className="flex flex-wrap justify-between gap-x-10 py-4 text-xl font-bold tracking-tight md:text-3xl"><span>4,000+ SKUs</span><span>1 invoice</span><span>Next-day delivery</span><span className="text-[#d62828]">1,842 orders dispatched today</span></p>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  const c = [
    [p.team[2], "Safety & PPE", "640 SKUs"],
    [p.gallery[2], "Packaging", "520 SKUs"],
    [p.gallery[5], "Housekeeping", "410 SKUs"],
    [p.gallery[3], "Tools & welding", "1,120 SKUs"],
    [p.s.machinery, "Pipes & fittings", "870 SKUs"],
  ] as const;
  return (
    <section id="categories" className="bg-[#ffc800] py-24 font-work-sans text-[#1b1b1b] md:py-32">
      <h2 className="px-5 text-5xl leading-[0.9] font-extrabold tracking-[-0.06em] md:px-10 md:text-9xl">Shop by category</h2>
      {/* pallet racking: five bays, two beams */}
      <ul className="mt-14 grid grid-cols-2 border-y-[14px] border-[#1c4fa1] md:grid-cols-6 md:border-y-0">
        {c.map(([ph, t, n], i) => (
          <li key={t} className={`group relative border-x-[7px] border-[#1c4fa1] md:border-t-[14px] ${i < 2 ? "md:col-span-3" : "md:col-span-2"} ${i === 4 ? "max-md:col-span-2" : ""}`}>
            <div className="relative mx-[4%] mt-[8%] aspect-[4/3] overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 md:mt-[4%]"><Photo photo={ph} sizes="(min-width:768px) 48vw, 50vw" className="object-cover" frameClassName="absolute inset-0" /></div>
            <div className="mt-0 flex flex-wrap items-center justify-between gap-x-4 bg-[#e85d10] px-4 py-3 md:px-6"><h3 className="text-xl leading-tight font-extrabold tracking-tight md:text-4xl">{t}</h3><span className="bg-white px-3 py-1 text-base font-bold whitespace-nowrap md:text-xl">{n}</span></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Catalogue() {
  return (
    <section id="catalogue" className="bg-white px-5 pb-24 md:px-10">
      <div className="mx-auto max-w-7xl border-t-4 border-[#d62828] pt-10">
        <Reveal className="mb-8">
          <h2 className="font-work-sans text-4xl font-extrabold text-[#1b1b1b]">Bulk price list</h2>
          <p className="mt-2 text-[#1b1b1b]/60">Live tier pricing, ex-GST. Add items to build a quote. Bestsellers shown; full catalogue on request.</p>
        </Reveal>
        <BulkCatalog />
      </div>
    </section>
  );
}

function Why() {
  const w = [
    [Truck, "Next-day delivery", "Own fleet across Delhi NCR; 3-day shipping pan-India."],
    [CreditCard, "30-day credit", "For GST-registered businesses after a quick KYC."],
    [Boxes, "Consolidated billing", "One monthly invoice across all your sites and cost centres."],
    [Headset, "Dedicated manager", "A named account manager for buyers above ₹2 lakh a month."],
  ] as const;
  return (
    <section id="why" className="bg-[#1b1b1b] px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {w.map(([Icon, t, d], i) => (
          <Reveal key={t} delay={i * 0.06} className="font-work-sans">
            <span className="grid size-12 place-items-center bg-[#d62828] text-white"><Icon className="size-6" aria-hidden /></span>
            <h3 className="mt-4 text-lg font-bold text-white">{t}</h3>
            <p className="mt-1 text-sm text-white/60">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Account() {
  return (
    <section id="account" className="bg-[#f6f6f6] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-work-sans text-4xl font-extrabold text-[#1b1b1b]">Open a business account</h2>
          <p className="mt-4 text-[#1b1b1b]/65">Unlock credit terms, contract pricing and your own ordering portal. Approval in 24 hours.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden"><Photo photo={p.tall} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="border-2 border-[#1b1b1b] bg-white p-6 font-work-sans md:p-8"
          fields={[
            { name: "company", label: "Business name", type: "text", required: true, half: true },
            { name: "gstin", label: "GSTIN", type: "text", required: true, half: true, placeholder: "07AAACM1234A1Z5" },
            { name: "name", label: "Contact person", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "spend", label: "Expected monthly spend", type: "select", options: ["Under ₹50,000", "₹50,000 – ₹2 lakh", "₹2 – 10 lakh", "Above ₹10 lakh"], required: true },
          ]}
          labelClassName="text-sm font-semibold text-[#1b1b1b]"
          inputClassName="border border-[#1b1b1b]/20 bg-white px-3.5 py-2.5 text-[#1b1b1b] focus:border-[#d62828]"
          buttonClassName="w-full bg-[#d62828] py-4 font-bold text-white hover:bg-[#1b1b1b]"
          submitLabel="Apply for account"
          successClassName="text-[#1b1b1b]"
          successTitle="Application received"
          successMessage="Our credit team will verify your GSTIN and activate your account within 24 hours."
        />
      </div>
    </section>
  );
}

function HowToOrder() {
  const s = [
    ["Open an account", "GST number and a 2-minute form. Approved the same day."],
    ["Build your list", "Search the catalogue, see tier prices and add to your quote list."],
    ["Confirm & pay", "Pay online, or use 30-day credit once your account is verified."],
    ["Next-day delivery", "Orders before 4 p.m. dispatch the same evening across the metro."],
  ];
  const teeth = `polygon(0 0,100% 0,${Array.from({ length: 41 }, (_, k) => `${100 - k * 2.5}% ${k % 2 ? "100%" : "calc(100% - 16px)"}`).join(",")})`;
  return (
    <section id="how-to-order" className="overflow-hidden bg-[#d62828] px-5 py-24 font-work-sans text-white md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[96rem] gap-14 lg:grid-cols-[1fr_1fr]">
        <h2 className="text-6xl leading-[0.88] font-extrabold tracking-[-0.06em] md:text-9xl lg:sticky lg:top-40 lg:self-start">How ordering works</h2>
        {/* the till roll */}
        <div className="relative">
          <div className="relative z-10 h-9 rounded-full bg-[#1b1b1b] shadow-[inset_0_6px_0_#000]" aria-hidden />
          <div className="overflow-hidden px-4 pb-10 md:px-10">
            <Reveal variant="clip" duration={1.4}>
              <div className="-mt-4 bg-white px-6 pt-14 pb-14 text-[#1b1b1b] md:px-12" style={{ clipPath: teeth }}>
                <ol>
                  {s.map(([t, d], i) => (
                    <li key={t} className="grid grid-cols-[3.2rem_1fr] border-b-[3px] border-dashed border-[#1b1b1b] py-6">
                      <span className="text-3xl font-extrabold text-[#d62828]">{i + 1}×</span>
                      <div><h3 className="text-3xl font-extrabold tracking-tight">{t}</h3><p className="mt-1 text-lg">{d}</p></div>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 flex h-20 justify-between" aria-hidden>{bars.map((w, i) => <span key={i} className="bg-[#1b1b1b]" style={{ width: `${w * 0.3}%` }} />)}</div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 pb-24 font-work-sans md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-work-sans text-2xl font-extrabold text-[#1b1b1b]">Trade account FAQ</h2>
        <Reveal className="mt-6">
          <Accordion
            items={[
              { title: "Who can open a trade account?", content: "Any registered business with a GST number: offices, retailers, restaurants, schools and contractors." },
              { title: "Do you offer credit terms?", content: "Yes, 30-day credit after three months of regular orders, subject to a simple credit check." },
              { title: "Can I return items?", content: "Unopened stock can be returned within 14 days for a full credit note." },
            ]}
            itemClassName="border-b border-[#1b1b1b]/15"
            buttonClassName="py-4 font-bold text-[#1b1b1b]"
            panelClassName="pb-4 text-[#1b1b1b]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1b1b1b] px-5 py-10 font-work-sans text-sm text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-extrabold text-white"><span className="bg-[#d62828] px-1.5">METRO</span> Wholesale Supplies</p>
        <p>Okhla Industrial Area Phase II, New Delhi 110020</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function B2B09() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Categories />
        <Catalogue />
        <Why />
        <HowToOrder />
        <Faq />
        <Account />
      </main>
      <Footer />
    </div>
  );
}
