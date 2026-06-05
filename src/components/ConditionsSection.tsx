import { SectionHeading } from "@/components/SectionHeading";
import { conditions } from "@/lib/site";

export function ConditionsSection() {
  return (
    <section id="conditions" className="scroll-mt-24">
      <SectionHeading
        eyebrow="Conditions"
        title="募集要項"
        description="勤務時間・休日・給与形態など、働く条件の詳細をご確認ください。"
      />

      <div className="mt-8 space-y-6">
        <div className="surface overflow-hidden">
          <div className="border-b border-slate-200 bg-brand-50/50 px-6 py-4">
            <h3 className="font-black text-slate-900">共通条件</h3>
          </div>
          <dl className="divide-y divide-slate-200">
            {conditions.common.map((item) => (
              <div
                key={item.label}
                className="grid gap-2 px-6 py-4 sm:grid-cols-[10rem_1fr]"
              >
                <dt className="text-sm font-bold text-slate-900">{item.label}</dt>
                <dd className="text-sm leading-7 text-slate-700">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="surface overflow-hidden">
          <div className="border-b border-slate-200 bg-mint-50/50 px-6 py-4">
            <h3 className="font-black text-slate-900">給与形態</h3>
          </div>
          <div className="grid gap-4 p-6 md:grid-cols-2">
            {conditions.salaries.map((salary) => (
              <div
                key={salary.jobTitle}
                className="rounded-2xl bg-white/80 p-5 ring-1 ring-slate-200"
              >
                <div className="text-xs font-extrabold text-slate-500">{salary.jobTitle}</div>
                <div className="mt-2 flex flex-wrap items-baseline gap-2">
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-800">
                    {salary.type}
                  </span>
                  <span className="text-2xl font-black text-slate-900">{salary.range}</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{salary.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface overflow-hidden">
          <div className="border-b border-slate-200 bg-brand-50/50 px-6 py-4">
            <h3 className="font-black text-slate-900">応募資格</h3>
          </div>
          <dl className="divide-y divide-slate-200">
            {conditions.qualifications.map((item) => (
              <div
                key={item.jobTitle}
                className="grid gap-2 px-6 py-4 sm:grid-cols-[10rem_1fr]"
              >
                <dt className="text-sm font-bold text-slate-900">{item.jobTitle}</dt>
                <dd className="text-sm leading-7 text-slate-700">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
