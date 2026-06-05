import Link from "next/link";
import { ClinicLogo, ClinicWordmark } from "@/components/ClinicLogo";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="surface">
      <div className="grid gap-10 p-6 md:grid-cols-2 md:items-center md:p-10">
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <ClinicLogo size="lg" variant="mark" />
            <ClinicWordmark subtitle="採用情報" />
          </div>
          <p className="inline-flex w-fit items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold text-brand-800 ring-1 ring-brand-100">
            看護師・介護士 募集中
          </p>
          <h1 className="text-balance text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
            {site.tagline}
          </h1>
          <p className="text-pretty text-base font-medium leading-7 text-slate-700 md:text-lg">
            {site.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#conditions"
              className="inline-flex items-center justify-center rounded-2xl bg-brand-600 px-5 py-3 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              募集要項を見る
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-extrabold text-slate-900 ring-1 ring-slate-200 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              応募・問い合わせ
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-24 -top-24 size-64 rounded-full bg-brand-200/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 size-64 rounded-full bg-mint-200/40 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-mint-500 p-[2px]">
            <div className="rounded-3xl bg-white/80 p-6 md:p-8">
              <div className="grid gap-4">
                <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                  <div className="text-xs font-extrabold text-slate-500">募集職種</div>
                  <div className="mt-2 text-lg font-black text-slate-900">看護師 / 介護士</div>
                  <div className="mt-1 text-sm font-semibold text-slate-600">
                    正社員・パート / ブランク可
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                  <div className="text-xs font-extrabold text-slate-500">勤務地</div>
                  <div className="mt-2 text-sm font-bold text-slate-800">{site.address}</div>
                  <div className="mt-1 text-sm text-slate-600">{site.access}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
