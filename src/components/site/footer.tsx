import Link from "next/link";
import { Smartphone } from "lucide-react";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 bg-ink text-paper py-6">
      <div className="container-page relative">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Smartphone className="size-4" aria-hidden="true" />
            <span className="font-display text-[15px] font-medium text-paper">
              Nursing Agla <span className="text-teal">Live</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/download"
              className="text-[12px] font-medium text-paper transition-colors hover:text-teal"
            >
              Download App
            </Link>
            <Link
              href="/contact"
              className="text-[12px] font-medium text-paper transition-colors hover:text-teal"
            >
              Contact
            </Link>
          </div>

          <p className="mt-2 text-[10px] text-paper/50 sm:mt-0">
            © {year} Nursing Agla Live. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
