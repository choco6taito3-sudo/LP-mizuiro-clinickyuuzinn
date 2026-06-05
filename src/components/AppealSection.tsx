import { SectionHeading } from "@/components/SectionHeading";
import { appealPoints } from "@/lib/site";

const icons = ["🤝", "📚", "⚖️", "🏘️"];

export function AppealSection() {
  return (
    <section id="appeal" className="scroll-mt-24">
      <SectionHeading
        eyebrow="Appeal"
        title="みずいろクリニックで働く魅力"
        description="患者さま・利用者さまと向き合いながら、スタッフ自身も成長できる環境を整えています。"
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {appealPoints.map((point, index) => (
          <div
            key={point.title}
            className="surface p-6"
          >
            <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-mint-100 text-2xl">
              {icons[index]}
            </div>
            <h3 className="text-lg font-black text-slate-900">{point.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">{point.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
