import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
};

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-[0.02em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variant === "primary" &&
          "bg-brand-strong text-white shadow-premium hover:-translate-y-0.5 hover:bg-brand",
        variant === "secondary" &&
          "bg-white/70 text-foreground ring-1 ring-inset ring-border hover:-translate-y-0.5 hover:bg-white",
        variant === "ghost" &&
          "bg-transparent text-brand-strong ring-1 ring-inset ring-brand/25 hover:bg-brand-soft",
        className,
      )}
    >
      {children}
    </Link>
  );
}
