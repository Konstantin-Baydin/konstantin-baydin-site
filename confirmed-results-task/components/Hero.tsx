"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { ctaLinks } from "@/data/content";

type HeroMetric = {
  value: string;
  label: string;
};

export function Hero({ metrics }: { metrics: HeroMetric[] }) {
  return (
    <section id="hero" className="section-shell pt-32 md:pt-36">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-5">Executive Personal Website</p>
          <h1 className="max-w-[11ch] text-[3rem] font-semibold leading-[0.96] text-ink md:max-w-[10ch] md:text-[4.6rem]">
            Константин Байдин
          </h1>
          <p className="mt-6 max-w-[18ch] text-2xl font-medium leading-tight text-ink md:text-3xl">
            Руководитель коммерческого направления
          </p>
          <p className="mt-5 max-w-[30rem] text-lg leading-8 text-muted md:text-xl">
            Строю управляемые коммерческие системы через аналитику, развитие
            команды и процессы, которые делают рост выручки прогнозируемым.
          </p>
          <p className="mt-5 max-w-[34rem] text-base leading-7 text-muted md:text-lg">
            В фокусе: рост оборота на +18%, дополнительная выручка +7 млн ₽ в
            месяц и масштабирование команды с 5 до 10 менеджеров.
          </p>
          <div className="mt-8 grid gap-3 sm:flex">
            <Button
              href={ctaLinks.resume.href}
              fullWidth
              disabled={!ctaLinks.resume.available}
              download
            >
              Скачать резюме
            </Button>
            <Button
              href={ctaLinks.portfolio.href}
              variant="secondary"
              fullWidth
              download={ctaLinks.portfolio.download}
            >
              Смотреть портфолио
            </Button>
          </div>
        </div>

        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="surface-card overflow-hidden p-4 md:p-5"
          >
            <div className="relative aspect-[4/4.35] overflow-hidden rounded-[22px] bg-[#e9e5db]">
              <Image
                src="/konstantin-baydin.png"
                alt="Константин Байдин"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="surface-card mt-4 grid gap-4 p-5 sm:grid-cols-2"
          >
            {metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <p className="text-2xl font-semibold text-accent md:text-[2rem]">
                  {metric.value}
                </p>
                <p className="mt-2 max-w-[12rem] text-sm leading-6 text-muted">
                  {metric.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
