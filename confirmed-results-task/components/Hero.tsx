"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { ctaLinks } from "@/data/content";
import { Container } from "@/components/Container";
import { heroFadeUp } from "@/lib/motion";

type HeroMetric = {
  value: string;
  label: string;
};

export function Hero({ metrics }: { metrics: HeroMetric[] }) {
  return (
    <section id="hero" className="section-spacing-hero">
      <Container>
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <h1 className="text-balance max-w-[11ch] text-display-1 font-semibold text-ink md:max-w-[10ch]">
            Константин Байдин
          </h1>
          <p className="mt-6 max-w-[18ch] text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-[1.15] text-ink">
            Руководитель коммерческого направления
          </p>
          <p className="mt-6 max-w-[30rem] text-body text-muted md:text-lg">
            Строю управляемые коммерческие системы через аналитику, развитие
            команды и процессы, которые делают рост выручки прогнозируемым.
          </p>
          <div className="mt-8 grid gap-3 sm:flex">
            <Button
              href={ctaLinks.resume.href}
              fullWidth
              disabled={!ctaLinks.resume.available}
              download={ctaLinks.resume.downloadName}
            >
              Скачать резюме
            </Button>
            <Button
              href={ctaLinks.portfolio.href}
              variant="secondary"
              fullWidth
              download={ctaLinks.portfolio.downloadName}
            >
              Смотреть портфолио
            </Button>
          </div>
        </div>

        <div className="relative">
          <motion.div
            {...heroFadeUp}
            className="surface-card overflow-hidden p-4 md:p-5"
          >
            <div className="relative aspect-[4/4.35] overflow-hidden rounded-[22px] bg-[#e9e5db]">
              <Image
                src="/konstantin-baydin.webp"
                alt="Константин Байдин"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </motion.div>

          <motion.div
            initial={heroFadeUp.initial}
            animate={heroFadeUp.animate}
            transition={{ ...heroFadeUp.transition, delay: 0.08 }}
            className="surface-card mt-4 grid gap-4 p-5 md:grid-cols-3"
          >
            {metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <p className="text-metric font-semibold text-accent">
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
      </Container>
    </section>
  );
}
