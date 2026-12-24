import { ArrowUpRight, ArrowDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  /** Opens in a new tab with an outbound arrow. */
  external?: boolean;
  /** Use a downward arrow for in-page jumps. */
  down?: boolean;
  className?: string;
  /** Label for the hero inspector, which reads the real size and colour. */
  measure?: string;
}

const base =
  "group inline-flex min-h-12 items-center justify-center gap-3 px-6 text-[0.95rem] font-medium tracking-tight transition-colors duration-300";

const variants = {
  primary: "bg-accent text-on-accent hover:bg-fg hover:text-canvas",
  ghost: "border border-dim text-fg hover:border-accent-text hover:text-accent-text",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  down = false,
  className,
  measure,
}: ButtonLinkProps) {
  const Icon = down ? ArrowDown : ArrowUpRight;
  return (
    <a
      href={href}
      className={cn(base, variants[variant], className)}
      {...(measure ? { "data-measure": measure, "data-measure-kind": variant === "primary" ? "color" : undefined } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      <Icon
        aria-hidden="true"
        className={cn(
          "size-4 transition-transform duration-300 ease-expo",
          down ? "group-hover:translate-y-0.5" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
        )}
      />
      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  );
}
