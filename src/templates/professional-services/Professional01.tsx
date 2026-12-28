import { Briefcase, Building2, Gavel, Landmark, Scale, ShieldCheck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp, Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
/* Mehta & Associates — "Legal Authority": parchment, burgundy, navy, classical rules and small caps. EB Garamond + Inter Tight. */

const p = getPhotos("professional-01");
const links = [
  { label: "Practice areas", href: "#practice" },
  { label: "Our counsel", href: "#counsel" },
  { label: "Matters", href: "#matters" },
  { label: "Consultation", href: "#consult" },
];

const practice = [
  [Briefcase, "Corporate & commercial", "M&A, joint ventures, shareholder agreements and regulatory approvals."],
  [Gavel, "Litigation & arbitration", "Commercial disputes before the Bombay High Court, NCLT and arbitral tribunals."],
  [Building2, "Real estate", "Title diligence, RERA compliance, development agreements and conveyancing."],
  [Landmark, "Banking & insolvency", "IBC proceedings, SARFAESI recoveries and debt restructuring."],
  [ShieldCheck, "Employment", "Policies, POSH compliance, terminations and labour-court representation."],
  [Scale, "Private client", "Wills, trusts, succession and family settlements."],
] as const;

function Header() {
  return (
    <header className="border-b border-[#0f1b33]/15 bg-[#f7f5f0] font-inter-tight">
      <div className="border-b border-[#0f1b33]/10 bg-[#0f1b33] py-2 text-center text-[11px] tracking-[0.3em] text-[#f7f5f0]/75 uppercase">Advocates & Solicitors · Mumbai · New Delhi · Est. 1974</div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="font-garamond text-3xl text-[#0f1b33]">Mehta <span className="text-[#6d1a2a] italic">&amp;</span> Associates</a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#0f1b33]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#6d1a2a]">{l.label}</a>)}
          <a href="#consult" className="border border-[#6d1a2a] px-5 py-2.5 text-[#6d1a2a] hover:bg-[#6d1a2a] hover:text-[#f7f5f0]">Request a consultation</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#0f1b33]" panelClassName="bg-[#f7f5f0] text-[#0f1b33]" linkClassName="font-garamond text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#f7f5f0] px-5 pt-8 pb-16 md:px-[2.5vw] md:pt-[2.5vw]">
      {/* a pair of scales: it swings, then finds its level */}
      <div className="relative mx-auto max-w-[110rem]">
        <div className="absolute top-0 left-1/2 z-10 h-2 w-[50vw] max-w-[66rem] -translate-x-1/2 md:h-3 md:w-[60vw]" aria-hidden>
          <div className="size-full animate-[level_4.2s_ease-in-out_both] rounded-full bg-[#0f1b33]" />
        </div>
        <span className="absolute top-1 left-1/2 z-20 size-8 -translate-1/2 rounded-full border-[6px] border-[#6d1a2a] bg-[#f7f5f0] md:size-14 md:border-[10px]" aria-hidden />
        <div className="absolute top-0 left-1/2 h-[64vw] w-1.5 -translate-x-1/2 bg-[#0f1b33] md:hidden" aria-hidden />
        <h1 className="relative grid grid-cols-2 gap-[4vw] font-garamond text-[clamp(1.9rem,8.2vw,3.6rem)] leading-[0.94] tracking-[-0.035em] md:absolute md:inset-0 md:grid-cols-[1fr_24vw_1fr] md:items-start md:gap-0 md:text-[clamp(3.4rem,6.9vw,8rem)]">
          <span className="block animate-[pan-l_4.2s_ease-in-out_both]">
            <svg viewBox="0 0 100 34" preserveAspectRatio="none" className="block h-[13vw] w-full md:h-[9vw]" aria-hidden><path d="M50 1L3 34M50 1L97 34" fill="none" stroke="#0f1b33" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg>
            <span className="block border-y-4 border-double border-[#0f1b33] bg-white px-2 py-[5vw] text-center text-[#0f1b33] md:py-[2.6vw]">Considered advice.</span>
          </span>{" "}
          <span className="block animate-[pan-r_4.2s_ease-in-out_both] md:col-start-3">
            <svg viewBox="0 0 100 34" preserveAspectRatio="none" className="block h-[13vw] w-full md:h-[9vw]" aria-hidden><path d="M50 1L3 34M50 1L97 34" fill="none" stroke="#0f1b33" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg>
            <span className="block border-y-4 border-double border-[#f7f5f0] bg-[#6d1a2a] px-2 py-[5vw] text-center text-[#f7f5f0] md:py-[2.6vw]"><em>Decisive</em> advocacy.</span>
          </span>
        </h1>
        <div className="relative mx-auto mt-8 aspect-[4/5] w-[70vw] overflow-hidden border-x-8 border-[#0f1b33] md:mt-0 md:aspect-[10/17] md:max-h-[44rem] md:w-[21vw] md:max-w-[23rem]"><Photo photo={p.gallery[4]} priority sizes="(min-width:768px) 22vw, 70vw" className="object-cover" frameClassName="absolute inset-0" /></div>
      </div>
      <div className="mx-auto mt-10 grid max-w-[96rem] items-end gap-8 border-t-8 border-[#0f1b33] pt-8 font-inter-tight md:mt-0 md:grid-cols-[1.4fr_auto_auto]">
        <p className="max-w-xl text-lg leading-relaxed text-[#0f1b33]/85 md:text-xl">A full-service law firm advising listed companies, family businesses and individuals on their most consequential matters.</p>
        <p className="flex items-center gap-4"><span className="font-garamond text-7xl leading-[0.8] text-[#6d1a2a]">50</span><span className="max-w-[8rem] text-base leading-tight">years as counsel of record</span></p>
        <div className="flex flex-wrap gap-4">
          <a href="#consult" className="bg-[#6d1a2a] px-7 py-4 text-[#f7f5f0] hover:bg-[#0f1b33]">Request a consultation</a>
          <a href="#practice" className="border-b border-[#0f1b33] px-1 py-4 text-[#0f1b33] hover:text-[#6d1a2a]">Our practice areas</a>
        </div>
      </div>
    </section>
  );
}

function Practice() {
  return (
    <section id="practice" className="bg-white px-5 py-20 text-[#0f1b33] md:px-10 md:py-28">
      {/* six practices carry the firm: a colonnade */}
      <div className="mx-auto max-w-[96rem]">
        <div className="border-x-[0.6rem] border-t-[0.6rem] border-[#0f1b33] bg-[#0f1b33] px-4 py-8 text-center shadow-[0_0.6rem_0_#6d1a2a] md:py-10">
          <h2 className="font-garamond text-[clamp(2.8rem,8vw,8rem)] leading-[0.9] tracking-[-0.03em] text-[#f7f5f0]">Where we advise</h2>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-14 px-1 pt-[0.6rem] sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-[1.6vw]">
          {practice.map(([Icon, t, d], i) => (
            <Reveal key={t} as="article" delay={i * 0.09} className="group">
              <div className="h-5 bg-[#d9d0bd]" /><div className="mx-2 h-4 rounded-b-xl bg-[#c5b99f]" />
              <div className="relative mx-4 flex h-80 items-center justify-center overflow-hidden bg-[repeating-linear-gradient(90deg,#f1ecdf_0_14px,#d8cfbc_18px,#f1ecdf_24px)] md:h-[27rem]">
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-[#6d1a2a] transition duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100" aria-hidden />
                <h3 className="relative rotate-180 font-garamond text-[clamp(1.8rem,2.6vw,2.7rem)] leading-none whitespace-nowrap transition duration-500 [writing-mode:vertical-rl] group-hover:text-[#f7f5f0]">{t}</h3>
              </div>
              <div className="mx-2 h-4 rounded-t-xl bg-[#c5b99f]" /><div className="h-5 bg-[#d9d0bd]" />
              <Icon className="mt-6 size-6 text-[#6d1a2a]" aria-hidden />
              <p className="mt-3 font-inter-tight text-base leading-snug text-[#0f1b33]/80">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="relative overflow-hidden bg-[#0f1b33] px-5 py-28 md:px-10">
      <Parallax offset={50} className="absolute inset-0 opacity-25"><Photo photo={p.gallery[0]} sizes="100vw" className="object-cover" frameClassName="absolute -inset-16" /></Parallax>
      <Reveal className="relative mx-auto max-w-4xl text-center">
        <p className="font-garamond text-[clamp(2rem,4vw,3.4rem)] leading-tight text-[#f7f5f0] italic">“The best litigation strategy is often the one that keeps you out of court. When it doesn&apos;t, be the best-prepared party in the room.”</p>
        <p className="mt-8 font-inter-tight text-xs tracking-[0.3em] text-[#f7f5f0]/60 uppercase">— Harish Mehta, founding partner, 1974</p>
      </Reveal>
    </section>
  );
}

function Counsel() {
  const c = [
    [p.tall, "Priya Mehta", "Managing Partner", "Corporate & M&A · LL.M., Harvard"],
    [p.team[1], "Anjali Deshmukh", "Partner", "Litigation & arbitration · Bombay High Court"],
    [p.team[2], "Kabir Rao", "Senior Associate", "Real estate & RERA"],
  ] as const;
  return (
    <section id="counsel" className="bg-[#f7f5f0] px-5 py-20 text-[#0f1b33] md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <Reveal><h2 className="font-garamond text-[clamp(3.2rem,9vw,9rem)] leading-[0.85] tracking-[-0.04em]">Our counsel</h2></Reveal>
        <div className="mt-12 grid items-start gap-6 md:grid-cols-[1.5fr_1fr_1fr]">
          {c.map(([ph, n, r, d], i) => (
            <Reveal key={n} delay={i * 0.1} className={`font-inter-tight ${i === 1 ? "md:mt-32" : i === 2 ? "md:mt-16" : ""}`}>
              <div className={`relative overflow-hidden ${i ? "aspect-[3/4]" : "aspect-[4/5]"}`}><Photo photo={ph} sizes="(min-width:768px) 42vw, 100vw" className="object-cover grayscale" frameClassName="absolute inset-0" /></div>
              <h3 className={`mt-5 font-garamond leading-none ${i ? "text-4xl" : "text-5xl md:text-7xl"}`}>{n}</h3>
              <p className="mt-3 text-lg text-[#6d1a2a]">{r}</p>
              <p className="text-base text-[#0f1b33]/80">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Matters() {
  const m = [
    ["₹1,850 crore", "Acquisition of a specialty-chemicals business", "Corporate · 2025", "8rem", "in a share purchase, including CCI approval and a carve-out of two manufacturing units."],
    ["₹320 crore", "Arbitration award upheld", "Arbitration · 2024", "11rem", "in defending a construction award against a Section 34 challenge before the Bombay High Court."],
    ["11 months", "Resolution plan for a textile mill", "Insolvency · 2024", "7rem", "the successful resolution applicant, through CIRP to NCLT approval."],
    ["14 acres", "Township redevelopment", "Real estate · 2023", "9rem", "on a joint development agreement for a site with 1,100 existing tenants."],
  ];
  return (
    <section id="matters" className="bg-white px-5 py-20 text-[#0f1b33] md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Reveal><h2 className="font-garamond text-[clamp(3rem,8.4vw,8.4rem)] leading-[0.85] tracking-[-0.04em]">Representative matters</h2></Reveal>
          <p className="font-inter-tight text-lg">Client names are struck out. Privilege does not expire when the matter does.</p>
        </div>
        <ol className="mt-12 border-t-4 border-double border-[#0f1b33]">
          {m.map(([fig, t, meta, w, d]) => (
            <Reveal as="li" key={t} className="grid gap-x-10 gap-y-4 border-b border-[#0f1b33]/30 py-8 md:grid-cols-[1fr_1.1fr] md:items-center md:py-10">
              <p className="font-garamond text-[clamp(3.4rem,8.4vw,8.2rem)] leading-[0.8] tracking-[-0.045em] whitespace-nowrap text-[#6d1a2a]">{fig}</p>
              <div>
                <h3 className="font-garamond text-3xl leading-none md:text-4xl">{t}</h3>
                <p className="mt-4 font-inter-tight text-lg leading-relaxed">Acted for <Redacted w={w} />{d.startsWith("the") ? ", " : " "}{d}</p>
                <p className="mt-3 font-inter-tight text-base text-[#6d1a2a]">{meta}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="mt-14 grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-stretch">
          <Reveal className="relative min-h-64 overflow-hidden"><Photo photo={p.gallery[2]} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
          <div className="grid grid-cols-2 gap-px bg-[#0f1b33]/30 font-inter-tight">
            {[[1200, "+", "matters concluded"], [38, "", "lawyers"], [9400, " Cr", "₹ transaction value (FY25)"], [4, "", "offices"]].map(([n, s, l]) => (
              <div key={l as string} className="bg-white p-5 md:p-8">
                <CountUp to={n as number} suffix={s as string} className="font-garamond text-5xl md:text-6xl" />
                <p className="mt-1 text-base text-[#0f1b33]/80">{l as string}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className="bg-[#6d1a2a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-garamond text-5xl text-[#f7f5f0]">Request a consultation</h2>
          <p className="mt-5 font-inter-tight text-[#f7f5f0]/80">Initial consultations are confidential and conducted by a partner. We conduct a conflict check before any substantive discussion.</p>
          <address className="mt-10 font-inter-tight text-sm leading-7 text-[#f7f5f0]/80 not-italic">
            Mehta House, 21 Ballard Estate<br />Fort, Mumbai 400001<br />
            <a href="tel:+912222615500" className="underline-offset-4 hover:underline">+91 22 2261 5500</a>
          </address>
        </Reveal>
        <ContactForm
          className="bg-[#f7f5f0] p-6 font-inter-tight md:p-8"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true, half: true },
            { name: "org", label: "Organisation", type: "text", half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "area", label: "Practice area", type: "select", options: practice.map((x) => x[1]), required: true },
            { name: "matter", label: "Brief description (no confidential details yet)", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-xs tracking-[0.2em] text-[#0f1b33]/70 uppercase"
          inputClassName="border-b border-[#0f1b33]/25 bg-transparent px-1 py-2.5 text-[#0f1b33] focus:border-[#6d1a2a]"
          buttonClassName="w-full bg-[#0f1b33] py-4 text-sm tracking-[0.2em] text-[#f7f5f0] uppercase hover:bg-[#6d1a2a]"
          submitLabel="Submit request"
          successClassName="text-[#0f1b33]"
          successTitle="Request received"
          successMessage="Our office will contact you within one business day after a conflict check."
        />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f7f5f0] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#6d1a2a] uppercase">Before you instruct us</p>
          <h2 className="mt-3 font-garamond text-5xl text-[#0f1b33]">Frequently asked</h2>
        </div>
        <Reveal>
          <Accordion
            items={[
              { title: "How are your fees structured?", content: "Advisory work is billed hourly or as a fixed fee agreed in writing. Litigation is quoted by stage, so there are no open-ended bills." },
              { title: "Is my first consultation confidential?", content: "Yes. Attorney-client privilege applies from the first conversation, whether or not you go on to instruct us." },
              { title: "Which courts do you appear before?", content: "The Supreme Court, the Delhi and Bombay High Courts, NCLT benches and commercial arbitration tribunals." },
              { title: "How quickly can you act on an urgent matter?", content: "For injunctions and urgent filings, a partner can review your papers the same day." },
            ]}
            itemClassName="border-b border-[#0f1b33]/15"
            buttonClassName="py-5 text-left font-garamond text-2xl text-[#0f1b33]"
            panelClassName="pb-5 text-[#0f1b33]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Redacted({ w }: { w: string }) {
  return <span className="mx-1 inline-block h-[1em] translate-y-[0.16em] bg-[#0f1b33]" style={{ width: w }}><span className="sr-only">name withheld</span></span>;
}

function Footer() {
  return (
    <footer className="bg-[#0f1b33] px-5 py-12 font-inter-tight text-xs text-[#f7f5f0]/55 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="font-garamond text-2xl text-[#f7f5f0]">Mehta &amp; Associates</p>
        <p className="mt-4 max-w-3xl leading-6">As per the rules of the Bar Council of India, this website is not intended to solicit work. Information here is for general knowledge and is not legal advice.</p>
        <p className="mt-4">© 2026 Mehta &amp; Associates. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function Professional01() {
  return (
    <div className="bg-[#f7f5f0]">
      <Header />
      <main>
        <Hero />
        <Practice />
        <Quote />
        <Counsel />
        <Matters />
        <Faq />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
