import Link from "next/link";
import { ClinicLogo, ClinicWordmark } from "@/components/ClinicLogo";
import { navItems, site, telHref } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-white/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link href="#" className="flex items-center gap-3">
          <ClinicLogo size="sm" variant="mark" />
          <ClinicWordmark subtitle="採用情報" />
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="ページ内ナビゲーション"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={telHref(site.phone)}
            className="hidden rounded-2xl bg-white px-4 py-2 text-sm font-extrabold text-slate-900 ring-1 ring-slate-200 transition hover:bg-slate-50 md:inline-flex"
          >
            電話する
          </Link>
          <Link
            href="#contact"
            className="inline-flex rounded-2xl bg-brand-600 px-4 py-2 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-700"
          >
            応募する
          </Link>
        </div>
      </div>
    </header>
  );
}
