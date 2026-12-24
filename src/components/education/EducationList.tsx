"use client";

import { credentials } from "@/data/credentials";
import { matchesTech } from "@/data/evidence";
import { cn } from "@/lib/cn";
import { useSkill } from "@/lib/skill-store";

/** Education and certifications. Credentials backing the selected technology stay lit. */
export function EducationList() {
  const selected = useSkill();

  return (
    <ol aria-label="Education and certifications" className="border-t border-line-strong">
      {credentials.map((c) => {
        const matches = matchesTech(c.tech, selected);
        return (
          <li
            key={c.id}
            data-match={selected ? matches && c.tech.length > 0 : undefined}
            className={cn(
              "grid items-baseline gap-x-8 gap-y-1 border-b border-line-strong py-6 transition-opacity duration-300 sm:grid-cols-[9rem_1fr_auto]",
              selected && !matches && "opacity-35",
            )}
          >
            <p className="eyebrow">{c.kind}</p>
            <h3 className="font-display text-[1.3rem] leading-snug font-medium tracking-tight sm:text-2xl">{c.title}</h3>
            <p className="text-sm text-mute sm:text-right">
              {[c.issuer, c.period, c.status].filter(Boolean).join("  ·  ")}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
