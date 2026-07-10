"use client";

import { motion } from "framer-motion";
import { cardHover, fadeUp } from "@/lib/motion";

type MetricCardProps = {
  value: string;
  title: string;
};

export function MetricCard({ value, title }: MetricCardProps) {
  return (
    <motion.div
      {...fadeUp}
      whileHover={cardHover}
      className="surface-card flex h-full flex-col p-6 md:p-7"
    >
      <p className="text-metric font-semibold text-accent">{value}</p>
      <p className="mt-3 max-w-[13rem] text-base leading-6 text-muted">
        {title}
      </p>
    </motion.div>
  );
}
