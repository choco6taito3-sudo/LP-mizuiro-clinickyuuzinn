import { SectionHeading } from "@/components/SectionHeading";
import { jobTypes } from "@/lib/site";

export function JobTypesSection() {
  return (
    <section id="jobs" className="scroll-mt-24">
      <SectionHeading
        eyebrow="Jobs"
        title="募集職種"
        description="看護師・介護士の仲間を募集しています。それぞれの役割と求める人物像をご確認ください。"
      />

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {jobTypes.map((job) => (
          <article
            key={job.id}
            className="surface flex flex-col p-6 md:p-8"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-black text-slate-900">{job.title}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-700">{job.subtitle}</p>
              </div>
              <span className="rounded-full bg-mint-50 px-3 py-1 text-xs font-extrabold text-mint-800 ring-1 ring-mint-100">
                募集中
              </span>
            </div>

            <div className="space-y-5 text-sm">
              <div>
                <h4 className="font-bold text-slate-900">仕事内容</h4>
                <ul className="mt-2 space-y-1.5 text-slate-700">
                  {job.duties.map((duty) => (
                    <li key={duty} className="flex gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" />
                      <span>{duty}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-slate-900">応募資格</h4>
                <ul className="mt-2 space-y-1.5 text-slate-700">
                  {job.requirements.map((req) => (
                    <li key={req} className="flex gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint-500" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-brand-50/70 p-4 ring-1 ring-brand-100">
                <h4 className="text-xs font-extrabold text-brand-800">求める人物像</h4>
                <p className="mt-2 leading-7 text-slate-700">{job.personality}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
