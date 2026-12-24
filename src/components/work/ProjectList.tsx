"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import { DelrityVisual, LexisVisual, MzansiVisual } from "@/components/work/Visuals";
import { matchesTech } from "@/data/evidence";
import { technologyById } from "@/data/layers";
import { caseStudies, type CaseVisual } from "@/data/work";
import { cn } from "@/lib/cn";
import { useSkill } from "@/lib/skill-store";

const visuals: Record<CaseVisual, () => React.JSX.Element> = {
  delrity: DelrityVisual,
  mzansi: MzansiVisual,
  lexis: LexisVisual,
};

/**
 * Projects as an index: big names, one open at a time. When a technology
 * is selected in the Stack section, projects that used it stay lit and
 * the rest recede.
 */
export function ProjectList() {
  const [openId, setOpenId] = useState<string | null>(caseStudies[0].id);
  const selected = useSkill();
  const selectedName = selected ? technologyById[selected]?.name : null;

  return (
    <ol className="border-t border-line-strong">
      {caseStudies.map((study) => {
        const open = openId === study.id;
        const matches = matchesTech(study.tech, selected);
        const Visual = visuals[study.visual];
        return (
          <li
            key={study.id}
            data-match={selected ? matches : undefined}
            className={cn("border-b border-line-strong transition-opacity duration-300", selected && !matches && "opacity-35")}
          >
            <h3>
              <button
                type="button"
                id={`${study.id}-trigger`}
                aria-expanded={open}
                aria-controls={`${study.id}-panel`}
                onClick={() => setOpenId(open ? null : study.id)}
                className="group grid w-full grid-cols-[2.25rem_1fr_auto] items-center gap-x-3 py-6 text-left md:grid-cols-[3.5rem_1fr_auto_auto] md:gap-x-6 md:py-9"
              >
                <span className="eyebrow">{study.index}</span>
                <span
                  className={cn(
                    "font-display text-[clamp(2rem,5vw,4.4rem)] leading-none tracking-[-0.04em] transition-[font-weight,font-stretch,color] duration-500 ease-expo group-hover:font-bold group-hover:text-accent-large",
                    open ? "font-bold" : "font-medium",
                  )}
                >
                  {study.name}
                </span>
                <span className="eyebrow hidden text-right md:block">
                  {selected && matches ? (
                    <span className="text-accent-text">Uses {selectedName}</span>
                  ) : (
                    study.kind
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-10 place-items-center border border-line-strong transition-all duration-500 ease-expo group-hover:border-accent-text group-hover:text-accent-text",
                    open && "rotate-45 border-accent bg-accent text-on-accent group-hover:border-accent group-hover:text-on-accent",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>

            <div id={`${study.id}-panel`} role="region" aria-labelledby={`${study.id}-trigger`} className="disclosure" data-open={open}>
              <div inert={!open}>
                <div className="grid items-center gap-8 pt-2 pb-10 md:pb-14 xl:grid-cols-12 xl:gap-12">
                  <div className="xl:col-span-7">
                    <Visual />
                  </div>
                  <div className="xl:col-span-5">
                    <p className="eyebrow mb-4 md:hidden">{study.kind}</p>
                    <p className="text-[1.05rem] leading-relaxed text-mute">{study.summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${study.name} technologies`}>
                      {study.stack.map((item) => (
                        <li
                          key={item}
                          className={cn(
                            "border px-3 py-1.5 font-mono text-[0.78rem]",
                            item === selectedName
                              ? "border-accent bg-accent text-on-accent"
                              : "border-line-strong text-mute",
                          )}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    {study.note ? <p className="mt-5 text-sm text-dim">{study.note}</p> : null}
                    <a
                      href={study.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link mt-7 inline-flex min-h-11 items-center gap-2 border-b border-line-strong pb-1 text-[0.95rem] transition-colors hover:border-accent-text hover:text-accent-text"
                    >
                      {study.link.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 ease-expo group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
