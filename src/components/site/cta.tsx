import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "outline" | "light" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-sand shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_14px_30px_-18px_rgba(10,22,40,0.9)] hover:bg-royal",
  accent:
    "bg-teal text-white shadow-[0_14px_30px_-16px_rgba(15,169,140,0.9)] hover:bg-teal-deep",
  outline:
    "border border-ink/15 bg-transparent text-ink hover:border-ink/30 hover:bg-ink/[0.04]",
  light:
    "bg-paper text-ink shadow-[0_14px_30px_-18px_rgba(0,0,0,0.55)] hover:bg-sand",
  ghost: "bg-transparent text-ink hover:bg-ink/[0.05]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[13px]",
  md: "h-12 px-5 text-sm",
  lg: "h-[54px] px-7 text-[15px]",
};

export function ctaClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function CtaLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  ...props
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  if (external) {
    return (
      <a
        href={href}
        className={ctaClasses(variant, size, className)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={ctaClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

export function CtaButton({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
} & ComponentProps<"button">) {
  return (
    <button className={ctaClasses(variant, size, className)} {...props}>
      {children}
    </button>
  );
}

export function ArrowGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={cn(
        "size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5",
        className,
      )}
    >
      <path
        d="M4 10h11M10.5 5.5 15 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export type CtaVariant = Variant;
export type CtaSize = Size;
