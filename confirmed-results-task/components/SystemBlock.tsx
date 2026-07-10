"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  BriefcaseBusiness,
  LineChart,
  Target,
  Users,
} from "lucide-react";
import { executiveEase, fadeUp } from "@/lib/motion";

const iconMap = {
  users: Users,
  target: Target,
  "bar-chart": BarChart3,
  "line-chart": LineChart,
  briefcase: BriefcaseBusiness,
};

type Step = {
  label: string;
  icon: keyof typeof iconMap;
};

type PeopleTrack = {
  title: string;
  chain: readonly string[];
  text: string;
};

export function SystemBlock({
  steps,
  summary,
  peopleTrack,
}: {
  steps: readonly Step[];
  summary: string;
  peopleTrack: PeopleTrack;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="surface-card overflow-hidden p-6 md:p-8">
        <div className="space-y-3">
          {steps.map((step, index) => {
            const Icon = iconMap[step.icon];
            return (
              <div key={step.label}>
                <motion.div
                  initial={fadeUp.initial}
                  whileInView={fadeUp.whileInView}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: index * 0.05, ease: executiveEase }}
                  className="flex items-center gap-4 rounded-3xl border border-line bg-white px-5 py-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-lg font-semibold text-ink">{step.label}</p>
                </motion.div>
                {index < steps.length - 1 ? (
                  <div className="flex justify-center py-2">
                    <div className="h-6 w-px bg-line" />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      <div className="grid gap-6">
        <div className="surface-card flex items-center p-6 md:p-8">
          <p className="text-lg leading-8 text-muted">{summary}</p>
        </div>
        <div className="surface-card p-6 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            {peopleTrack.title}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {peopleTrack.chain.map((item, index) => (
              <div key={item} className="flex items-center gap-3">
                <div className="rounded-2xl bg-accent-soft px-4 py-3 text-sm font-semibold text-ink md:text-base">
                  {item}
                </div>
                {index < peopleTrack.chain.length - 1 ? (
                  <div className="text-accent">→</div>
                ) : null}
              </div>
            ))}
          </div>
          <p className="mt-5 text-base leading-7 text-muted">
            {peopleTrack.text}
          </p>
        </div>
      </div>
    </div>
  );
}
