"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { executiveEase } from "@/lib/motion";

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
    "inline-flex min-h-12 items-center justify-center rounded-button px-5 text-sm font-semibold transition-all duration-250 ease-executive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-page",
    fullWidth && "w-full",
    disabled && "pointer-events-none opacity-50",
    variant === "primary"
      ? "bg-accent text-white shadow-accent hover:bg-blue-700"
      : "border border-line bg-white text-ink hover:bg-slate-50",
  );
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const shouldOpenNewTab = isExternal || Boolean(download);

  return (
    <motion.div
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.99 }}
      transition={{ duration: 0.2, ease: executiveEase }}
    >
      <a
        href={href}
        className={className}
        download={download || undefined}
        target={shouldOpenNewTab ? "_blank" : undefined}
        rel={shouldOpenNewTab ? "noopener noreferrer" : undefined}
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
