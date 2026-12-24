"use client";

import { useEffect, useRef } from "react";
import { cssVars } from "@/lib/css-vars";

/** How far from the pointer (px) a letter still responds. */
const RADIUS = 340;

/**
 * The hero name, set in a variable font. Each letter swells in weight and
 * width as the pointer comes near it. The heading keeps one accessible name;
 * the letters are decoration. Without a fine pointer, or when the visitor
 * prefers reduced motion, nothing is attached and the name is just static type.
 */
export function VariableName({ lines, label }: { lines: readonly string[]; label: string }) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    if (reduced.matches || !finePointer.matches) return;

    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-letter]"));
    let frame = 0;
    let x = -1e5;
    let y = -1e5;

    const paint = () => {
      frame = 0;
      // Read every position first, then write, so the browser lays out once.
      const centres = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2] as const;
      });
      letters.forEach((l, i) => {
        const d = Math.hypot(centres[i][0] - x, centres[i][1] - y);
        const t = Math.max(0, 1 - d / RADIUS);
        l.style.setProperty("--t", (t * t * (3 - 2 * t)).toFixed(3));
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      schedule();
    };
    const onLeave = () => {
      x = y = -1e5;
      schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  let index = 0;
  return (
    <h1
      ref={root}
      id="hero-title"
      aria-label={label}
      data-measure="h1"
      data-measure-kind="type"
      // The size is `--name`, set by the hero on a wrapper inside its size
      // container: it comes from the width of the column (so the swell can never
      // push the name past the edge: measured with the pointer at its worst
      // position, "Lephalala" is 3.48em wide, 3.03em at rest) and from the height
      // of the screen. The hero reads the same value to place the text beside it.
      className="font-display text-(length:--name) leading-[0.86] tracking-[-0.045em]"
    >
      {lines.map((line, li) => (
        <span key={line} aria-hidden="true" className="vn-line">
          <span className={li === 0 ? "text-accent-large" : undefined}>
            {Array.from(line).map((ch) => {
              const i = index++;
              return (
                <span key={i} data-letter className="vn-letter" style={cssVars({ "--i": i })}>
                  {ch}
                </span>
              );
            })}
          </span>
        </span>
      ))}
    </h1>
  );
}
