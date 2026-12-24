"use client";

import { X } from "lucide-react";
import { evidenceCount, evidenceFor, evidenceSummary } from "@/data/evidence";
import { layers, technologyById } from "@/data/layers";
import { cn } from "@/lib/cn";
import { setSkill, toggleSkill, useSkill } from "@/lib/skill-store";

/**
 * Every technology as a toggle. Selecting one highlights, in the sections
 * below, the projects, roles and credentials that actually used it. A filled
 * square marks the technologies that appear in that evidence.
 */
export function SkillIndex() {
  const selected = useSkill();
  const tech = selected ? technologyById[selected] : null;
  const summary = selected ? evidenceSummary(selected) : "";
  const items = selected ? evidenceFor(selected) : [];

  return (
    <div>
      <p className="max-w-xl text-mute">
        Select a technology to see where I&rsquo;ve used it.{" "}
        <span className="text-dim">
          <span aria-hidden="true" className="mr-1.5 inline-block size-2 translate-y-px bg-accent-text" />
          marks the ones with evidence below.
        </span>
      </p>

      <div className="mt-10 border-t border-line-strong">
        {layers.map((layer, li) => (
          <div
            key={layer.id}
            role="group"
            aria-labelledby={`layer-${layer.id}`}
            className="grid gap-x-8 gap-y-3 border-b border-line py-5 sm:grid-cols-[11rem_1fr] sm:items-baseline"
          >
            <p id={`layer-${layer.id}`} className="eyebrow flex gap-3 sm:pt-2.5">
              <span className="text-accent-text">{String(li + 1).padStart(2, "0")}</span>
              {layer.name}
            </p>
            <ul className="flex flex-wrap gap-2">
              {layer.technologies.map((t) => {
                const active = selected === t.id;
                const hasEvidence = evidenceCount(t.id) > 0;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleSkill(t.id)}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-2.5 border px-4 font-display text-[1.05rem] tracking-tight transition-colors duration-200",
                        active
                          ? "border-accent bg-accent text-on-accent"
                          : "border-line-strong text-fg hover:border-accent-text hover:text-accent-text",
                      )}
                    >
                      {hasEvidence ? (
                        <span
                          aria-hidden="true"
                          className={cn("size-1.5 shrink-0", active ? "bg-on-accent" : "bg-accent-text")}
                        />
                      ) : null}
                      {t.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div aria-live="polite" className="mt-8 min-h-[5.5rem] border-l-2 border-accent-text pl-5">
        {tech ? (
          <>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-display text-xl font-medium tracking-tight">{tech.name}</span>
              <span className="text-mute">{tech.note}</span>
              <button
                type="button"
                onClick={() => setSkill(null)}
                className="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm text-dim transition-colors hover:text-accent-text"
              >
                <X aria-hidden="true" className="size-3.5" />
                Clear
              </button>
            </p>
            <p className="mt-1 text-sm text-dim">
              {summary ? (
                <>
                  <span className="text-fg">{summary}.</span> {items.map((e) => e.label).join(" · ")}
                </>
              ) : (
                "Listed as a skill; not tied to a specific project or role on this page."
              )}
            </p>
          </>
        ) : (
          <p className="text-sm text-dim">Nothing selected.</p>
        )}
      </div>
    </div>
  );
}
