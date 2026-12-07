"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Smartphone, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/site";
import { Logo } from "@/components/site/logo";
import { CtaLink, ArrowGlyph } from "@/components/site/cta";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-ink/[0.07] bg-sand/85 shadow-[0_8px_30px_-24px_rgba(10,22,40,0.4)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-page">
        <div
          className={cn(
            "flex items-center justify-between transition-all duration-300",
            scrolled ? "h-[66px]" : "h-[78px]",
          )}
        >
          <Logo compact />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors",
                        active
                          ? "text-ink"
                          : "text-mutedink hover:text-ink",
                      )}
                    >
                      {link.label}
                      {active && (
                        <motion.span
                          layoutId={reduce ? undefined : "nav-active"}
                          className="absolute inset-x-3.5 -bottom-[3px] h-[2px] rounded-full bg-teal"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/login"
              className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-mutedink transition-colors hover:text-ink"
            >
              Log in
            </Link>
            <CtaLink href="/download" size="sm" className="pl-4">
              <Smartphone className="size-3.5" aria-hidden="true" />
              Download App
            </CtaLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <CtaLink href="/download" size="sm" className="h-9 px-3.5 text-[12px]">
              <Smartphone className="size-3.5" aria-hidden="true" />
              App
            </CtaLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="grid size-10 place-items-center rounded-full border border-ink/10 bg-paper/70 text-ink backdrop-blur transition-colors hover:bg-paper"
            >
              <Menu className="size-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            id="mobile-navigation"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            />
            <motion.div
              initial={reduce ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduce ? undefined : { x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex w-[86%] max-w-[360px] flex-col bg-sand shadow-float"
            >
              <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
                <Logo compact />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid size-10 place-items-center rounded-full border border-ink/10 bg-paper text-ink"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
                <ul className="flex flex-col">
                  {navLinks.map((link, index) => {
                    const active =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);
                    return (
                      <motion.li
                        key={link.href}
                        initial={reduce ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12 + index * 0.045, duration: 0.4 }}
                        className="border-b border-ink/[0.07]"
                      >
                        <Link
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center justify-between py-4 font-display text-[22px] font-medium tracking-tight",
                            active ? "text-ink" : "text-ink/65",
                          )}
                        >
                          {link.label}
                          <span className="font-mono text-[10px] text-mutedink/60">
                            0{index + 1}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="space-y-3 border-t border-ink/10 bg-paper/50 px-5 py-5">
                <CtaLink href="/download" size="md" className="w-full">
                  <Smartphone className="size-4" aria-hidden="true" />
                  Download App
                  <ArrowGlyph />
                </CtaLink>
                <CtaLink href="/login" variant="outline" size="md" className="w-full">
                  Log in / Sign up
                </CtaLink>
                <p className="pt-1 text-center font-mono text-[9.5px] tracking-[0.18em] text-mutedink uppercase">
                  Learn · Practice · Progress
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
