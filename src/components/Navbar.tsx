"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import Logo from "@/components/Logo";
import { navLinks, contact } from "@/components/site";
import { cn } from "@/lib/cn";

export default function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4 md:px-6">
        <nav
          className={cn(
            "mx-auto flex h-16 max-w-[1200px] items-center justify-between rounded-full px-5 transition-all duration-300 md:px-7",
            scrolled
              ? "bg-paper shadow-[0_16px_40px_-24px_rgba(19,28,53,0.45)] ring-1 ring-line"
              : "bg-transparent shadow-none ring-transparent"
          )}
          aria-label="Main"
        >
          <Logo />

          <div className="flex items-center">
            <div className="hidden items-center gap-6 md:flex">
              {navLinks.map((link) => {
                const active = pathname === link.href.split("#")[0];
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-[10px] uppercase tracking-[0.14em] transition-colors",
                      active ? "font-medium text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-paper pt-28 md:hidden"
          >
            <div className="flex flex-col gap-2 px-8">
              {navLinks.map((link, i) => {
                const active = pathname === link.href.split("#")[0];
                return (
                  <motion.div
                    key={link.href}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block py-5 font-display text-3xl font-semibold tracking-tight transition-colors",
                        active ? "text-ember" : "text-ink hover:text-ember"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between text-sm text-muted">
              <a href={contact.phoneHref}>{contact.phone}</a>
              <span>Make Your Mark</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
