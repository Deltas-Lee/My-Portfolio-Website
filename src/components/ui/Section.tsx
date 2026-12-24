import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface SectionProps {
  id: string;
  number: string;
  label: string;
  /** The section heading. Wrap one word in <Accent> for the serif italic. */
  title: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * A section is a heading set large over its content. The page has a dock on
 * the left from lg up, so the heading sits above the content instead of in a
 * side column, which gives the content the whole width that is left.
 */
export function Section({ id, number, label, title, children, className }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={cn("relative border-t border-line py-20 md:py-32", className)}>
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <header>
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="text-accent-text">{number}</span>
              <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
              <span>{label}</span>
            </p>
            <h2
              id={titleId}
              className="mt-5 font-display text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-balance"
            >
              {title}
            </h2>
          </Reveal>
        </header>
        <div className="mt-12 min-w-0 md:mt-16">{children}</div>
      </div>
    </section>
  );
}

/** Serif-italic accent used inside headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal text-accent-large italic tracking-normal">{children}</em>;
}
