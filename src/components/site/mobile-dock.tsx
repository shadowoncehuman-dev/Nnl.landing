"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Smartphone } from "lucide-react";

export function MobileDock() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const nearBottom =
        window.innerHeight + window.scrollY > doc.scrollHeight - 220;
      setVisible(window.scrollY > 620 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduce ? false : { y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <div className="mx-auto flex max-w-md items-center gap-2 rounded-2xl border border-ink/10 bg-sand/90 p-2 shadow-[0_-8px_40px_-20px_rgba(10,22,40,0.5)] backdrop-blur-xl">
            <Link
              href="/courses"
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-ink/10 bg-paper text-[13px] font-medium text-ink"
            >
              <BookOpen className="size-4" aria-hidden="true" />
              Courses
            </Link>
            <Link
              href="/download"
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-ink text-[13px] font-medium text-sand"
            >
              <Smartphone className="size-4" aria-hidden="true" />
              Get the app
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
