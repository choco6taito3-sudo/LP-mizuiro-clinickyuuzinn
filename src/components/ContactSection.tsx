import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { mailtoHref, site, telHref } from "@/lib/site";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="surface p-6 md:p-10">
        <SectionHeading
          eyebrow="Contact"
          title="応募・問い合わせ"
          description="ご応募・ご質問は、メールまたはお電話にてお気軽にご連絡ください。見学のご相談も承ります。"
        />

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-white/80 p-6 ring-1 ring-slate-200">
            <div className="text-xs font-extrabold text-slate-500">メールでのお問い合わせ</div>
            <Link
              href={mailtoHref(site.email)}
              className="mt-3 block text-lg font-black text-brand-700 underline-offset-2 hover:underline"
            >
              {site.email}
            </Link>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              件名に「応募」または「問い合わせ」とご記載ください。通常2営業日以内にご返信いたします。
            </p>
          </div>

          <div className="rounded-2xl bg-white/80 p-6 ring-1 ring-slate-200">
            <div className="text-xs font-extrabold text-slate-500">お電話でのお問い合わせ</div>
            <Link
              href={telHref(site.phone)}
              className="mt-3 block text-lg font-black text-brand-700 underline-offset-2 hover:underline"
            >
              {site.phone}
            </Link>
            <p className="mt-3 text-sm leading-7 text-slate-600">{site.phoneHours}</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-brand-50/70 p-5 ring-1 ring-brand-100">
          <p className="text-sm leading-7 text-slate-700">
            履歴書・職務経歴書をお持ちの方は、メールに添付してお送りください。面接日程はご都合に合わせて調整いたします。
          </p>
        </div>
      </div>
    </section>
  );
}
