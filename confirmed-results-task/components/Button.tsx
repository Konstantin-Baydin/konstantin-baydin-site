"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  disabled?: boolean;
  download?: boolean | string;
};

export function Button({
  href,
  children,
  variant = "primary",
  fullWidth = false,
  disabled = false,
  download = false,
}: ButtonProps) {
  const className = cn(
    "inline-flex min-h-12 items-center justify-center rounded-2xl px-5 text-sm font-semibold transition-colors",
    fullWidth && "w-full",
    disabled && "pointer-events-none opacity-50",
    variant === "primary"
      ? "bg-accent text-white shadow-[0_12px_24px_rgba(37,99,235,0.18)] hover:bg-blue-700"
      : "border border-line bg-white text-ink hover:bg-slate-50",
  );
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  return (
    <motion.div
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.99 }}
    >
      <a
        href={href}
        className={className}
        download={download || undefined}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        aria-disabled={disabled}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault();
          }
        }}
      >
        {children}
      </a>
    </motion.div>
  );
}
