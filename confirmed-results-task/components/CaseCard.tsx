"use client";

import { motion } from "framer-motion";
import { cardHover, fadeUp } from "@/lib/motion";

type CaseCardProps = {
  title: string;
  problem: string;
  action: string;
  resultPrimary: string;
  resultSecondary: string;
  note?: string;
  takeaway?: string;
};

export function CaseCard({
  title,
  problem,
  action,
  resultPrimary,
  resultSecondary,
  note,
  takeaway,
}: CaseCardProps) {
  return (
    <motion.article
      {...fadeUp}
      whileHover={cardHover}
      className="surface-card flex h-full flex-col p-6 md:p-7"
    >
      <h3 className="text-xl font-semibold text-ink">{title}</h3>
      <div className="mt-5 space-y-4 text-sm leading-6 text-muted">
        <div>
          <p className="mb-1 font-semibold text-accent">Проблема</p>
          <p>{problem}</p>
        </div>
        <div>
          <p className="mb-1 font-semibold text-accent">Что сделал</p>
          <p>{action}</p>
        </div>
      </div>
      <div className="mt-auto border-t border-line pt-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
          Результат
        </p>
        <p className="text-2xl font-semibold text-accent">{resultPrimary}</p>
        <p className="mt-2 text-base leading-6 text-muted">{resultSecondary}</p>
        {note ? (
          <p className="mt-4 text-sm leading-6 text-muted">{note}</p>
        ) : null}
        {takeaway ? (
          <p className="mt-4 rounded-2xl bg-accent-soft px-4 py-3 text-sm leading-6 text-ink">
            {takeaway}
          </p>
        ) : null}
      </div>
    </motion.article>
  );
}
