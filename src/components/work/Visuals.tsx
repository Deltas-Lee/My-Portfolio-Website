import { Lock } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Three distinct, illustrative visuals for the case studies. They are
 * drawings of the idea behind each project, not screenshots, and each one
 * says so. All motion is CSS and stops under reduced motion.
 */

function Frame({ children, caption, className }: { children: ReactNode; caption: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[5/4] overflow-hidden border border-line-strong bg-raised sm:aspect-[4/3]",
        className,
      )}
    >
      {children}
      <p className="eyebrow absolute right-4 bottom-3 text-[0.62rem] text-dim">{caption}</p>
    </div>
  );
}

/* ── Delrity: a template-to-published flow inside a browser frame ───────── */
export function DelrityVisual() {
  const steps = ["Template", "Details", "Publish"];
  return (
    <Frame caption="Illustration, not a screenshot">
      <div className="flex h-9 items-center gap-2 border-b border-line px-4">
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden="true" className="size-2 rounded-full border border-line-strong" />
        ))}
        <span className="ml-3 flex h-5 flex-1 items-center border border-line px-3 font-mono text-[0.65rem] text-dim">
          delrity.com
        </span>
      </div>

      <div className="grid h-[calc(100%-2.25rem)] grid-rows-[auto_1fr_auto] gap-5 px-5 pt-5 pb-10 sm:px-7 sm:pt-7 sm:pb-11">
        <div>
          <ol className="grid grid-cols-3 gap-3">
            {steps.map((s, i) => (
              <li key={s} className="font-mono text-[0.65rem] tracking-widest text-dim uppercase">
                <span className={cn(i === 0 && "text-accent-text")}>{`0${i + 1}`}</span> {s}
              </li>
            ))}
          </ol>
          <div className="mt-3 h-px w-full bg-line">
            <div className="step-bar h-px bg-accent" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            ["h-2/5", "w-3/5"],
            ["h-1/3", "w-4/5"],
            ["h-1/2", "w-2/5"],
          ].map(([a, b], i) => (
            <div
              key={i}
              className={cn(
                "flex flex-col gap-2 border p-3",
                i === 0 ? "border-accent-text/70 bg-raised-2" : "border-line bg-canvas/40",
              )}
            >
              <div className={cn("w-full bg-line-strong/70", a)} />
              <div className={cn("h-1.5 bg-line-strong/70", b)} />
              <div className="h-1.5 w-1/2 bg-line" />
              <div className="mt-auto h-1.5 w-1/3 bg-line" />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-[0.7rem] text-mute">
            <span>Your business name</span>
            <span aria-hidden="true" className="caret inline-block h-3.5 w-px bg-accent" />
          </div>
          <span className="bg-accent px-4 py-2 text-xs font-medium text-on-accent">Publish</span>
        </div>
      </div>
    </Frame>
  );
}

/* ── Freelance work: one phone app and one web app on shared services ────── */
export function MzansiVisual() {
  return (
    <Frame caption="Illustration, not a screenshot">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(var(--color-line-strong) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative grid h-full grid-rows-[minmax(0,1fr)_auto] gap-4 px-6 pt-6 pb-11 sm:px-9 sm:pt-9 sm:pb-12">
        <div className="grid min-h-0 grid-cols-[auto_minmax(0,1fr)] items-stretch gap-5 sm:gap-8">
          {/* Mobile app */}
          <div className="flex aspect-[9/17] h-full flex-col gap-2.5 rounded-[1.1rem] border border-dim bg-raised p-3 transition-colors duration-300 hover:border-accent-text">
            <span className="mx-auto h-1 w-8 rounded-full bg-line-strong" />
            <div className="h-1/4 bg-line-strong/70" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="size-4 shrink-0 bg-line-strong/70" />
                <span className="h-1.5 flex-1 bg-line" />
              </div>
            ))}
            <span className="mt-auto h-5 bg-accent/90" />
          </div>

          {/* Web app */}
          <div className="flex h-full min-w-0 flex-col border border-dim bg-raised transition-colors duration-300 hover:border-accent-text">
            <div className="flex h-6 items-center gap-1.5 border-b border-line px-3">
              {[0, 1, 2].map((i) => (
                <span key={i} aria-hidden="true" className="size-1.5 rounded-full border border-line-strong" />
              ))}
            </div>
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="h-2 w-1/3 bg-fg/80" />
              <div className="h-1.5 w-2/3 bg-line-strong/70" />
              <div className="mt-1 grid flex-1 grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="border border-line bg-raised-2" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Shared services underneath both */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border border-accent-text/60 px-3 py-2 font-mono text-[0.62rem] tracking-widest text-mute uppercase sm:text-[0.66rem]">
          <span>Flutter &middot; iOS &amp; Android</span>
          <span className="text-accent-text">REST APIs</span>
          <span>Next.js &middot; Web</span>
        </div>
      </div>
    </Frame>
  );
}

/* ── Lexis+ France: a legal document, deliberately redacted ─────────────── */
export function LexisVisual() {
  const lines: Array<{ w: string; kind: "text" | "redacted" | "hit" }> = [
    { w: "w-11/12", kind: "text" },
    { w: "w-full", kind: "redacted" },
    { w: "w-10/12", kind: "text" },
    { w: "w-7/12", kind: "hit" },
    { w: "w-full", kind: "redacted" },
    { w: "w-9/12", kind: "text" },
    { w: "w-11/12", kind: "redacted" },
    { w: "w-6/12", kind: "text" },
    { w: "w-full", kind: "text" },
    { w: "w-10/12", kind: "redacted" },
    { w: "w-11/12", kind: "text" },
    { w: "w-8/12", kind: "text" },
  ];
  return (
    <Frame caption="Illustration, nothing shown is real">
      <div className="absolute inset-5 border border-line bg-raised-2 p-5 sm:inset-8 sm:p-7">
        <div className="mb-5 flex items-center justify-between">
          <div className="h-2.5 w-1/3 bg-fg/80" />
          <span className="font-mono text-[0.62rem] tracking-widest text-dim uppercase">§ 000</span>
        </div>
        <div className="space-y-3">
          {lines.map((l, i) => (
            <div
              key={i}
              className={cn(
                "h-2",
                l.w,
                l.kind === "text" && "bg-line-strong",
                l.kind === "redacted" && "redaction border border-line",
                l.kind === "hit" && "bg-accent",
              )}
            />
          ))}
        </div>
        <div className="absolute right-5 bottom-5 left-5 flex items-center gap-2 border-t border-line pt-3 font-mono text-[0.65rem] tracking-wider text-mute uppercase sm:right-7 sm:bottom-6 sm:left-7">
          <Lock aria-hidden="true" className="size-3.5 text-accent-text" />
          Confidential, intentionally not shown
        </div>
      </div>
    </Frame>
  );
}
