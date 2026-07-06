import {
  cases,
  contacts,
  focusItems,
  heroMetrics,
  keyMetrics,
  legacyBlock,
  materials,
  navItems,
  system,
  teamGrowth,
  timeline,
} from "@/data/content";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MetricCard } from "@/components/MetricCard";
import { SectionTitle } from "@/components/SectionTitle";
import { FocusCard } from "@/components/FocusCard";
import { CaseCard } from "@/components/CaseCard";
import { SystemBlock } from "@/components/SystemBlock";
import { Timeline90Days } from "@/components/Timeline90Days";
import { MaterialsBlock } from "@/components/MaterialsBlock";
import { ContactBlock } from "@/components/ContactBlock";
import { TeamGrowthBlock } from "@/components/TeamGrowthBlock";
import { LegacyBlock } from "@/components/LegacyBlock";

export default function Page() {
  return (
    <main className="min-h-screen bg-page">
      <Header navItems={navItems} />
      <Hero metrics={heroMetrics} />

      <section className="section-spacing">
        <div className="section-shell">
          <SectionTitle
            eyebrow="Ключевые результаты"
            title="Результаты, которые считываются сразу"
            description="Результаты стали следствием работы с командой, процессами, аналитикой и клиентской базой."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {keyMetrics.map((metric) => (
              <MetricCard key={metric.title} {...metric} />
            ))}
          </div>
        </div>
      </section>

      <section id="team-growth" className="section-spacing pt-0">
        <div className="section-shell">
          <SectionTitle
            eyebrow="Развитие команды"
            title={teamGrowth.title}
            description={teamGrowth.description}
          />
          <div className="mt-10">
            <TeamGrowthBlock
              items={teamGrowth.items}
              takeaway={teamGrowth.takeaway}
            />
          </div>
        </div>
      </section>

      <section id="focus" className="section-spacing pt-0">
        <div className="section-shell">
          <SectionTitle
            eyebrow="Мой управленческий фокус"
            title="Система строится через четыре опорных направления"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {focusItems.map((item) => (
              <FocusCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section id="cases" className="section-spacing pt-0">
        <div className="section-shell">
          <SectionTitle
            eyebrow="Ключевые кейсы"
            title="Четыре кейса, которые подтверждают управленческую логику"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {cases.map((item) => (
              <CaseCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section id="system" className="section-spacing pt-0">
        <div className="section-shell">
          <SectionTitle
            eyebrow="Моя система управления"
            title="Рост выручки появляется как результат управляемой цепочки"
          />
          <div className="mt-10">
            <SystemBlock
              steps={system.steps}
              summary={system.summary}
              peopleTrack={system.peopleTrack}
            />
          </div>
        </div>
      </section>

      <section id="first-90-days" className="section-spacing pt-0">
        <div className="section-shell">
          <SectionTitle
            eyebrow="Первые 90 дней"
            title="Первый квартал нужен, чтобы диагностировать систему и запустить измеримые изменения"
          />
          <div className="mt-10">
            <Timeline90Days items={timeline} />
          </div>
        </div>
      </section>

      <section id="legacy" className="section-spacing pt-0">
        <div className="section-shell">
          <SectionTitle
            eyebrow="После внедрения"
            title={legacyBlock.title}
            description={legacyBlock.description}
          />
          <div className="mt-10">
            <LegacyBlock items={legacyBlock.items} />
          </div>
        </div>
      </section>

      <section id="materials" className="section-spacing pt-0">
        <div className="section-shell">
          <SectionTitle
            eyebrow="Материалы"
            title="Документы, которые можно открыть отдельно"
          />
          <div className="mt-10">
            <MaterialsBlock items={materials} />
          </div>
        </div>
      </section>

      <section id="contacts" className="section-spacing pt-0">
        <div className="section-shell">
          <ContactBlock contacts={contacts} />
        </div>
      </section>
    </main>
  );
}
