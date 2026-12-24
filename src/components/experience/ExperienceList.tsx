"use client";

import { matchesTech } from "@/data/evidence";
import { technologyById } from "@/data/layers";
import { journey } from "@/data/journey";
import { cn } from "@/lib/cn";
import { useSkill } from "@/lib/skill-store";

/** Work history as a ledger. Roles that used the selected technology stay lit. */
export function ExperienceList() {
  const selected = useSkill();
  const selectedName = selected ? technologyById[selected]?.name : null;

  return (
    <ol className="border-t border-line-strong">
      {journey.map((entry) => {
        const matches = matchesTech(entry.tech, selected);
        return (
          <li
            key={entry.id}
            data-match={selected ? matches : undefined}
            className={cn(
              "grid gap-x-8 gap-y-3 border-b border-line-strong py-8 transition-opacity duration-300 md:grid-cols-[11rem_1fr] md:py-10",
              selected && !matches && "opacity-35",
            )}
          >
            <p className="eyebrow flex items-center gap-2.5 md:pt-3">
              {entry.current ? <span aria-hidden="true" className="size-1.5 bg-accent" /> : null}
              {entry.period}
            </p>
            <div>
              <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-semibold tracking-[-0.03em]">
                {entry.role}
              </h3>
              <p className="mt-1.5 text-lg text-mute">
                {entry.org}
                {entry.place ? <span className="text-dim">{` · ${entry.place}`}</span> : null}
              </p>
              <ul className="mt-5 max-w-2xl space-y-2.5">
                {entry.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-mute">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-accent-text" />
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {entry.stack.map((item) => (
                  <li
                    key={item}
                    className={cn(
                      "border px-3 py-1.5 font-mono text-[0.78rem]",
                      item === selectedName ? "border-accent bg-accent text-on-accent" : "border-line-strong text-mute",
                    )}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
