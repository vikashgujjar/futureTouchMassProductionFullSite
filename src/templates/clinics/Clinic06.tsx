import { Eye, Glasses, ScanEye, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Clarity Eye Centre — "Optical Clarity": crisp white, cobalt, lens circles and focus rings. Sora. */

const p = getPhotos("clinic-06");
const links = [
  { label: "Treatments", href: "#treatments" },
  { label: "LASIK check", href: "#lasik" },
  { label: "Optical", href: "#optical" },
  { label: "Appointment", href: "#appointment" },
];

function Rings({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute rounded-full border border-[#2340ff]/15 ${className}`} aria-hidden>
      <div className="absolute inset-[12%] rounded-full border border-[#2340ff]/15" />
      <div className="absolute inset-[26%] rounded-full border border-[#2340ff]/20" />
      <div className="absolute inset-[40%] rounded-full bg-[#2340ff]/10" />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0a1030]/5 bg-[#fbfcff]/90 font-sora backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-lg font-semibold text-[#0a1030]">
          <span className="grid size-9 place-items-center rounded-full border-2 border-[#2340ff]"><span className="size-3 rounded-full bg-[#2340ff]" /></span>
          Clarity Eye Centre
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-[#0a1030]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#2340ff]">{l.label}</a>)}
          <a href="#appointment" className="rounded-full bg-[#2340ff] px-5 py-2.5 font-medium text-white hover:bg-[#0a1030]">Book eye test</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0a1030]" panelClassName="bg-white text-[#0a1030] border-b border-[#0a1030]/10" linkClassName="text-2xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#fbfcff] px-5 pt-14 pb-20 md:px-10">
      {/* an iris the size of the room */}
      <div className="absolute top-1/2 right-[-38vw] -z-10 aspect-square w-[120vw] -translate-y-1/2 opacity-30 md:right-[-14vw] md:w-[62vw] md:opacity-100">
        <div className="relative size-full overflow-hidden rounded-full">
          <Photo photo={p.hero} priority sizes="(min-width:768px) 62vw, 120vw" className="animate-[refocus_4.5s_ease-in-out_both] object-cover" frameClassName="absolute inset-0" />
        </div>
        <svg viewBox="0 0 600 600" className="fx-orbit absolute -inset-[6%] size-[112%]" style={vars({ "--fx-t": "90s" })} aria-hidden>
          {Array.from({ length: 72 }, (_, i) => <path key={i} d={i % 6 ? "M300 6v10" : "M300 6v22"} stroke="#2340ff" strokeWidth={i % 6 ? 1.5 : 3} transform={`rotate(${i * 5} 300 300)`} />)}
        </svg>
      </div>
      <div className="mx-auto max-w-7xl">
        <p className="font-sora text-sm font-medium text-[#2340ff]">LASIK · Cataract · Retina · Paediatric eye care</p>
        {/* read down the chart: each line comes into focus after the last */}
        <h1 className="mt-6 font-sora leading-[0.88] font-semibold tracking-[-0.06em] text-[#0a1030]">
          {[["See the", "text-[clamp(4.6rem,12.6vw,12.6rem)]", "6/60"], ["world in", "text-[clamp(3.4rem,9.4vw,9.4rem)]", "6/18"], ["sharp focus.", "text-[clamp(2.5rem,6.6vw,6.2rem)] text-[#2340ff]", "6/6"]].map(([w, c, n], i) => (
            <span key={w} className="flex items-baseline gap-4">
              <span className={`block animate-[text-focus_1.8s_cubic-bezier(0.3,0,0.2,1)_both] pb-[0.1em] ${c}`} style={{ animationDelay: `${0.2 + i * 0.7}s` }}>{w}</span>{" "}
              <span className="font-sora text-sm font-medium tracking-normal text-[#0a1030] max-md:hidden" aria-hidden>{n}</span>
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-md rounded-2xl bg-[#fbfcff]/90 font-sora text-lg text-[#0a1030]">Ahmedabad&apos;s eye centre for bladeless LASIK and same-day cataract surgery — with 38,000 procedures behind us.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3 font-sora text-sm font-medium">
          <a href="#lasik" className="rounded-full bg-[#2340ff] px-7 py-4 text-white hover:bg-[#0a1030]">Am I a LASIK candidate?</a>
          <a href="#appointment" className="rounded-full border border-[#0a1030] bg-white px-7 py-4 text-[#0a1030] hover:border-[#2340ff]">Book an eye test</a>
          <span className="rounded-full bg-[#0a1030] px-5 py-3 font-semibold text-white">6/6 vision, 98% of patients</span>
        </div>
      </div>
    </section>
  );
}

function Treatments() {
  const t = [
    [ScanEye, "Bladeless LASIK & SMILE", "Correct glasses up to −10D in 15 minutes per eye.", p.gallery[2]],
    [Sparkles, "Cataract surgery", "Premium multifocal lenses, home the same day.", p.gallery[5]],
    [Eye, "Retina & glaucoma", "OCT scans, injections and laser for diabetic eyes.", p.gallery[0]],
    [Glasses, "Children's eye care", "Squint, lazy eye and myopia control for growing eyes.", p.s.pediatrics],
  ] as const;
  return (
    <section id="treatments" className="bg-white px-5 py-24 font-sora text-[#0a1030] md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-semibold tracking-[-0.05em] md:text-8xl">Treatments</h2>
        {/* each photo is an eye, and it blinks */}
        <div className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
          {t.map(([Icon, n, d, ph], i) => (
            <article key={n} className="group">
              <div className="relative aspect-[1.9/1]">
                <div className="absolute inset-0 overflow-hidden rounded-[100%_0] bg-[#0a1030] transition-[border-radius] duration-700 group-hover:rounded-[2rem]">
                  <Photo photo={ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition duration-1000 group-hover:scale-105" frameClassName="absolute inset-0" />
                  <span className="absolute inset-x-0 top-0 h-1/2 origin-top animate-[blink-lid_6s_ease-in-out_infinite] bg-[#dfe4ff]" style={{ animationDelay: `${i * 1.3}s` }} aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 h-1/2 origin-bottom animate-[blink-lid_6s_ease-in-out_infinite] bg-[#dfe4ff]" style={{ animationDelay: `${i * 1.3}s` }} aria-hidden />
                </div>
              </div>
              <h3 className="mt-6 flex items-center gap-3 text-2xl font-semibold tracking-tight md:text-3xl"><Icon className="size-7 text-[#2340ff]" aria-hidden />{n}</h3>
              <p className="mt-2 text-lg">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lasik() {
  return (
    <section id="lasik" className="relative overflow-hidden bg-[#0a1030] px-5 py-24 md:px-10">
      <Rings className="-right-40 -bottom-40 size-[560px] border-white/10" />
      <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-sora text-4xl font-semibold text-white md:text-5xl">Are you a LASIK candidate?</h2>
          <p className="mt-4 font-sora text-white/60">Most people are, if these sound like you. A free 90-minute evaluation tells you for sure.</p>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-3xl">
            <Photo photo={p.gallery[3]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <Accordion
          className="font-sora"
          itemClassName="border-b border-white/10"
          buttonClassName="py-5 text-left text-lg font-medium text-white"
          panelClassName="pb-5 text-white/65"
          defaultOpen={0}
          items={[
            { title: "Are you 18 or older?", content: "Your prescription should have been stable for at least a year — usually true by your early twenties." },
            { title: "Is your power between −1 and −10?", content: "LASIK and SMILE treat short-sight, long-sight and astigmatism within this range. Higher powers may suit ICL lenses." },
            { title: "Is your cornea thick enough?", content: "We measure it with Pentacam topography during your evaluation. About 1 in 8 people need an alternative." },
            { title: "Any dry eye, pregnancy or diabetes?", content: "These don't rule you out but need checking first — tell the optometrist at your evaluation." },
            { title: "What does it cost?", content: "Bladeless LASIK from ₹55,000 for both eyes; SMILE from ₹95,000. EMI available." },
          ]}
        />
      </div>
    </section>
  );
}

function Optical() {
  return (
    <section id="optical" className="bg-[#fbfcff] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 className="font-sora text-4xl font-semibold text-[#0a1030] md:text-5xl">The optical studio</h2>
          <p className="mt-4 font-sora text-[#0a1030]/60">Frames from 40 brands, lenses cut in-house in 90 minutes. Blue-light, progressive and myopia-control lenses for kids.</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 font-sora text-sm">
            {["Free frame adjustment, forever", "1-year breakage warranty", "Contact lens trials", "Sunglasses with your power"].map((x) => (
              <li key={x} className="rounded-2xl bg-white p-4 text-[#0a1030] shadow-sm">{x}</li>
            ))}
          </ul>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="relative aspect-[3/4] overflow-hidden rounded-[2rem]">
            <Photo photo={p.tall} sizes="(min-width:1024px) 26vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
          <Reveal variant="clip" delay={0.1} className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[2rem]">
            <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 26vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Appointment() {
  return (
    <section id="appointment" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-sora text-4xl font-semibold text-[#0a1030] md:text-5xl">Book an appointment</h2>
          <p className="mt-4 font-sora text-[#0a1030]/60">C.G. Road, Navrangpura, Ahmedabad · Mon – Sat 9am – 7pm</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl">
            <Photo photo={p.about} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-3xl border border-[#0a1030]/10 bg-[#fbfcff] p-6 font-sora md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "Appointment for", type: "select", options: ["Routine eye test", "LASIK evaluation (free)", "Cataract consultation", "Retina / diabetic eye check", "Child eye check"], required: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "time", label: "Time", type: "time", required: true, half: true },
          ]}
          labelClassName="text-sm font-medium text-[#0a1030]"
          inputClassName="rounded-xl border border-[#0a1030]/15 bg-white px-4 py-3 text-[#0a1030] focus:border-[#2340ff]"
          buttonClassName="w-full rounded-full bg-[#2340ff] py-4 font-medium text-white hover:bg-[#0a1030]"
          submitLabel="Confirm appointment"
          successClassName="text-[#0a1030]"
          successTitle="You're booked"
          successMessage="Please avoid driving after a dilated eye exam. Details sent by SMS."
        />
      </div>
    </section>
  );
}

function Exam() {
  const s = [
    ["Vision test", "Distance and near vision, with and without glasses."],
    ["Eye pressure", "A painless check for glaucoma risk."],
    ["Retina scan", "Wide-field imaging of the back of the eye."],
    ["Doctor review", "Results explained, with a plan you can take home."],
  ];
  return (
    <section id="eye-exam" className="overflow-clip bg-[#0a1030] px-5 py-24 font-sora text-white md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div className="relative mx-auto aspect-square w-full max-w-xl">
          <svg viewBox="0 0 400 400" className="size-full -rotate-90" aria-hidden>
            {["#8fa0ff", "#6076ff", "#3d57ff", "#ffffff"].map((c, i) => (
              <circle key={c} cx="200" cy="200" r="168" fill="none" stroke={c} strokeWidth="46" pathLength={100} strokeDasharray="17 83" strokeDashoffset={-i * 18.75} />
            ))}
            <circle cx="200" cy="200" r="168" fill="none" stroke="#0a1030" strokeWidth="50" pathLength={1} strokeDasharray="1" className="animate-[unveil-ring_auto_linear_both] [animation-timeline:view()] [animation-range:entry_60%_cover_60%] max-md:hidden motion-reduce:hidden" />
            <circle cx="200" cy="200" r="60" fill="#2340ff" className="animate-[breathe_4s_ease-in-out_infinite]" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          </svg>
          <p className="absolute inset-0 grid place-content-center text-center"><span className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl">45</span><span className="text-sm">minutes</span></p>
        </div>
        <div>
          <h2 className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl">The 45-minute eye exam</h2>
          <ol className="mt-10">
            {s.map(([t, d], i) => (
              <li key={t} className="flex gap-5 border-t border-white/40 py-5">
                <span className="mt-1.5 size-5 shrink-0 rounded-full" style={{ background: ["#8fa0ff", "#6076ff", "#3d57ff", "#ffffff"][i] }} aria-hidden />
                <div><h3 className="text-2xl font-semibold">{t}</h3><p className="mt-1 text-white/90">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#eef1ff] px-5 py-24 font-sora md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-sora text-4xl font-semibold text-[#0a1030] md:text-5xl">Eye care questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "How often should I get my eyes checked?", content: "Every two years for most adults, and every year after 40 or if you have diabetes." },
              { title: "Will my pupils be dilated?", content: "Sometimes, for a full retina check. Vision is blurry for 3–4 hours, so bring sunglasses and avoid driving." },
              { title: "Can I get my glasses the same day?", content: "Single-vision lenses are usually ready in two hours. Progressives take two to three days." },
            ]}
            itemClassName="mb-3 rounded-2xl bg-white"
            buttonClassName="px-6 py-5 font-semibold text-[#0a1030]"
            panelClassName="px-6 pb-5 text-[#0a1030]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#0a1030]/5 bg-[#fbfcff] px-5 py-10 font-sora text-sm text-[#0a1030]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-semibold text-[#0a1030]">Clarity Eye Centre</p>
        <a href="tel:+917926401234" className="hover:text-[#2340ff]">079 2640 1234</a>
        <p>© 2026 · Ahmedabad</p>
      </div>
    </footer>
  );
}

export default function Clinic06() {
  return (
    <div className="bg-[#fbfcff]">
      <Header />
      <main>
        <Hero />
        <Treatments />
        <Lasik />
        <Optical />
        <Exam />
        <Faq />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
