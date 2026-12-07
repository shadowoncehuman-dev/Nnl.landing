import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export type CtaVariant = "primary" | "accent" | "outline" | "light" | "ghost";
export type CtaSize = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out disabled:pointer-events-none disabled:opacity-50";

const variants: Record<CtaVariant, string> = {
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

const sizes: Record<CtaSize, string> = {
  sm: "h-10 px-4 text-[13px]",
  md: "h-12 px-5 text-sm",
  lg: "h-[54px] px-7 text-[15px]",
};

export function ctaClasses(
  variant: CtaVariant = "primary",
  size: CtaSize = "md",
  className?: string
) {
  return cn(base, variants[variant], sizes[size], className);
}

export function CtaLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: CtaVariant;
  size?: CtaSize;
  className?: string;
  external?: boolean;
} & React.ComponentProps<"button">) {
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
    <a
      href={href}
      className={cn(ctaClasses(variant, size, className))}
    >
      {children}
    </a>
  );
}

export function ArrowGlyph({
  className,
}: {
  className?: string;
}) {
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
