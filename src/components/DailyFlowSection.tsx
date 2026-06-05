import { SectionHeading } from "@/components/SectionHeading";
import { dailyFlows } from "@/lib/site";

export function DailyFlowSection() {
  return (
    <section id="flow" className="scroll-mt-24">
      <SectionHeading
        eyebrow="Daily Flow"
        title="1日の流れ"
        description="職種ごとのおおまかなスケジュールの例です。シフトや担当により変動します。"
      />

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {dailyFlows.map((flow) => (
          <div key={flow.jobId} className="surface p-6 md:p-8">
            <h3 className="text-lg font-black text-slate-900">{flow.title}</h3>
            <ol className="mt-6 space-y-0">
              {flow.steps.map((step, index) => (
                <li key={step.time} className="relative flex gap-4 pb-6 last:pb-0">
                  {index < flow.steps.length - 1 ? (
                    <span
                      className="absolute left-[2.125rem] top-8 h-[calc(100%-1rem)] w-px bg-brand-200"
                      aria-hidden="true"
                    />
                  ) : null}
                  <div className="flex w-16 shrink-0 flex-col items-center">
                    <span className="rounded-xl bg-brand-600 px-2 py-1 text-xs font-extrabold text-white">
                      {step.time}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 rounded-2xl bg-white/80 p-4 ring-1 ring-slate-200">
                    <p className="text-sm font-semibold text-slate-800">{step.label}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
