"use client";

import { motion } from "framer-motion";

type MetricCardProps = {
  value: string;
  title: string;
};

export function MetricCard({ value, title }: MetricCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className="surface-card flex h-full flex-col p-6 md:p-7"
    >
      <p className="text-3xl font-semibold text-accent md:text-4xl">{value}</p>
      <p className="mt-3 max-w-[13rem] text-base leading-6 text-muted">
        {title}
      </p>
    </motion.div>
  );
}
