import Link from "next/link";
import { ClinicLogo, ClinicWordmark } from "@/components/ClinicLogo";
import { navItems, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/60 bg-white/60 backdrop-blur">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <ClinicLogo size="sm" variant="mark" />
            <ClinicWordmark />
          </div>
          <p className="text-sm text-slate-600">
            {site.address}
            <br />
            TEL: {site.phone}
            <br />
            Email: {site.email}
          </p>
          <p className="text-xs text-slate-500">
            ※記載の内容はサンプルです。実際の情報に差し替えてご利用ください。
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <div className="font-bold text-slate-900">ページ内リンク</div>
          <ul className="space-y-2 text-slate-700">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className="hover:underline" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <div className="font-bold text-slate-900">応募について</div>
          <p className="leading-7 text-slate-600">
            ご応募・ご質問はメールまたはお電話にてお気軽にお問い合わせください。
            {site.phoneHours}
          </p>
        </div>
      </div>
      <div className="border-t border-white/60 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Mizuiro Clinic
      </div>
    </footer>
  );
}
