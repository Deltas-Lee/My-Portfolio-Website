import { ArrowDownRight } from "lucide-react";
import { credentials } from "@/data/credentials";
import { journey } from "@/data/journey";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css-vars";

interface Row {
  label: string;
  href: string;
  title: string;
  meta: string;
  detail?: string;
}

// Everything here is read from the data files, so the hero can never say more
// than the Experience and Education sections do.
const [primary, secondary] = journey.filter((entry) => entry.current);
const degree = credentials.find((item) => item.kind === "Education");

const rows: Row[] = [];
if (primary) {
  rows.push({
    label: "Now",
    href: "#experience",
    title: primary.role,
    meta: [primary.org, primary.place].filter(Boolean).join(" · "),
    detail: primary.stack.slice(0, 4).join(" · "),
  });
}
if (secondary) {
  rows.push({
    label: "Also",
    href: "#experience",
    title: secondary.role,
    meta: [secondary.org, secondary.place].filter(Boolean).join(" · "),
    detail: secondary.stack.join(" · "),
  });
}
if (degree) {
  rows.push({
    label: "Studied",
    href: "#education",
    title: degree.title,
    meta: [degree.issuer, degree.period].filter(Boolean).join(" · "),
  });
}

/**
 * Who he is in five seconds: current roles and degree, each linking to its
 * section. It sits in the dock on wide screens and under the name on narrow
 * ones, so `id` keeps the two heading ids apart; `compact` drops the stack lines.
 */
export function Glance({ className, id = "glance-title", compact = false }: { className?: string; id?: string; compact?: boolean }) {
  if (rows.length === 0) return null;
  return (
    <aside
      aria-labelledby={id}
      data-measure="Now panel"
      className={cn("rise relative z-10", className)}
      style={cssVars({ "--i": 4 })}
    >
      <h2 id={id} className="sr-only">
        At a glance
      </h2>
      {/* A size container: the rows pick their layout from their own width,
          which the drag handle on the dock's edge changes. */}
      <ul className="@container border-t border-line-strong">
        {rows.map((row) => (
          <li key={row.label} className="border-b border-line">
            <a
              href={row.href}
              className={cn(
                "group grid grid-cols-[4rem_1fr_auto] items-start gap-x-3 transition-colors @max-[19rem]:grid-cols-[1fr_auto]",
                // In the dock, rows tighten on a short screen so the controls below stay in view.
                compact ? "py-3 [@media(max-height:800px)]:py-2 [@media(max-height:680px)]:py-1.5!" : "py-3.5",
              )}
            >
              <span className="eyebrow pt-1.5 @max-[19rem]:col-span-2 @max-[19rem]:pb-1.5 @max-[19rem]:pt-0">{row.label}</span>
              <span className="min-w-0">
                <span className="block font-display text-[1.05rem] leading-snug font-medium tracking-[-0.01em] transition-colors group-hover:text-accent-text">
                  {row.title}
                </span>
                <span className="mt-0.5 block text-sm text-mute">{row.meta}</span>
                {row.detail && !compact ? (
                  <span className="mt-1.5 block font-mono text-[0.72rem] leading-relaxed text-mute @max-[19rem]:hidden">
                    {row.detail}
                  </span>
                ) : null}
              </span>
              <ArrowDownRight
                aria-hidden="true"
                className="mt-1.5 size-4 text-dim transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent-text"
              />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
