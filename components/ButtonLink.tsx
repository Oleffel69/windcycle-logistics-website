import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: "calendar" | "arrow";
  className?: string;
};

const variants = {
  primary:
    "bg-wind-green text-white shadow-soft hover:bg-wind-moss hover:-translate-y-0.5",
  secondary:
    "bg-white text-wind-blue ring-1 ring-wind-line hover:bg-wind-ice hover:-translate-y-0.5",
  ghost:
    "bg-transparent text-wind-blue ring-1 ring-wind-line hover:bg-white hover:-translate-y-0.5"
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon = "arrow",
  className = ""
}: ButtonLinkProps) {
  const Icon = icon === "calendar" ? CalendarCheck : ArrowRight;

  return (
    <Link
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`}
      href={href}
    >
      <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
      <span>{children}</span>
    </Link>
  );
}
