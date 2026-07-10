"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Database,
  LineChart,
  Users,
} from "lucide-react";
import { cardHover, fadeUp } from "@/lib/motion";

const iconMap = {
  users: Users,
  briefcase: BriefcaseBusiness,
  "line-chart": LineChart,
  database: Database,
};

type FocusCardProps = {
  title: string;
  text: string;
  icon: keyof typeof iconMap;
};

export function FocusCard({ title, text, icon }: FocusCardProps) {
  const Icon = iconMap[icon];
  return (
    <motion.article
      {...fadeUp}
      whileHover={cardHover}
      className="surface-card h-full p-6 md:p-7"
    >
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-3 text-base leading-7 text-muted">{text}</p>
    </motion.article>
  );
}
