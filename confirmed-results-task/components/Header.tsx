"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/Button";
import { ctaLinks } from "@/data/content";
import { executiveEase } from "@/lib/motion";

type NavItem = {
  label: string;
  href: string;
};

export function Header({ navItems }: { navItems: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <div
        className={[
          "site-container flex items-center justify-between rounded-card border px-4 py-3 transition-all duration-250 ease-executive md:px-5",
          scrolled
            ? "border-line bg-white/92 shadow-executive backdrop-blur"
            : "border-white/60 bg-white/80 backdrop-blur",
        ].join(" ")}
      >
        <a href="#hero" className="text-base font-semibold text-ink md:text-lg">
          Константин Байдин
        </a>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-6 lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            href={ctaLinks.resume.href}
            variant="secondary"
            disabled={!ctaLinks.resume.available}
            download={ctaLinks.resume.downloadName}
          >
            Скачать резюме
          </Button>
        </div>

        <button
          type="button"
          aria-label="Открыть меню"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-white text-ink lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: executiveEase }}
            className="site-container mt-3 rounded-card border border-line bg-white p-4 shadow-executive lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-3 py-2 text-sm font-medium text-muted hover:bg-slate-50 hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
              <Button
                href={ctaLinks.resume.href}
                variant="secondary"
                fullWidth
                disabled={!ctaLinks.resume.available}
                download={ctaLinks.resume.downloadName}
              >
                Скачать резюме
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
