"use client";

import { motion } from "framer-motion";
import { cardHover, executiveEase, fadeUp } from "@/lib/motion";

type Item = {
  period: string;
  title: string;
  points: string[];
  result: string;
};

export function Timeline90Days({ items }: { items: Item[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {items.map((item, index) => (
        <motion.article
          key={item.period}
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={fadeUp.viewport}
          transition={{ duration: 0.45, delay: index * 0.06, ease: executiveEase }}
          whileHover={cardHover}
          className="surface-card h-full p-6 md:p-7"
        >
          <p className="text-sm font-semibold text-accent">{item.period}</p>
          <h3 className="mt-3 text-2xl font-semibold text-ink">{item.title}</h3>
          <ul className="mt-5 space-y-3 text-base leading-6 text-muted">
            {item.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-line pt-5">
            <p className="text-sm font-semibold text-accent">Результат</p>
            <p className="mt-2 text-base leading-7 text-muted">{item.result}</p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
