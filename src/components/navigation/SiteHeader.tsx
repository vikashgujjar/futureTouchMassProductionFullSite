import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MobileMenu } from "@/components/ui/MobileMenu";

const links = [
  { label: "Templates", href: "/#templates" },
  { label: "Industries", href: "/categories" },
  { label: "Approach", href: "/#approach" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:px-10">
        <Link href="/" className="group flex items-baseline gap-1 text-bone" aria-label="Atelier 120 home">
          <span className="font-display text-2xl italic tracking-tight">Atelier</span>
          <span className="rounded-full bg-signal px-1.5 py-0.5 text-[11px] font-semibold leading-none text-ink transition-transform group-hover:rotate-[-6deg]">
            120
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-bone/70 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-bone">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/#templates"
            className="hidden items-center gap-1.5 rounded-full bg-bone px-4 py-2 text-sm font-medium text-ink transition hover:bg-signal sm:inline-flex"
          >
            Browse library <ArrowUpRight className="size-4" aria-hidden />
          </Link>
          <MobileMenu
            links={links}
            variant="drawer"
            buttonClassName="text-bone"
            panelClassName="bg-ink-2 text-bone"
            linkClassName="font-display text-4xl italic"
          />
        </div>
      </div>
    </header>
  );
}
