"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInspect } from "@/lib/inspect-store";

interface Box {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  spec?: string;
  swatch?: string;
}

interface Gap {
  id: string;
  axis: "x" | "y";
  /** Where the marker starts, and how long it runs. */
  x: number;
  y: number;
  len: number;
}

interface Guide {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  dashed: boolean;
}

function hexOf(color: string): string | undefined {
  if (!color.startsWith("rgb")) return undefined;
  const n = color.match(/[\d.]+/g)?.map(Number);
  if (!n || n.length < 3 || (n.length > 3 && n[3] < 0.5)) return undefined;
  return `#${n
    .slice(0, 3)
    .map((v) => Math.round(v).toString(16).padStart(2, "0"))
    .join("")}`;
}

/** "__Bricolage_Grotesque_5f7c3c, ..." (what next/font generates) to "Bricolage Grotesque". */
function familyOf(stack: string): string {
  const first = stack.split(",")[0].replace(/["']/g, "").trim();
  return first.replace(/^__/, "").replace(/_[0-9a-f]{6,}$/i, "").replace(/_/g, " ");
}

/** The nearest neighbour below and to the right of each box, with the space between. */
function findGaps(boxes: Box[]): Gap[] {
  const gaps: Gap[] = [];
  for (const a of boxes) {
    let below: { b: Box; d: number } | null = null;
    let right: { b: Box; d: number } | null = null;
    for (const b of boxes) {
      if (a === b) continue;
      const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const dy = b.y - (a.y + a.h);
      if (overlapX > 24 && dy > 2 && dy < 160 && (!below || dy < below.d)) below = { b, d: dy };
      const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      const dx = b.x - (a.x + a.w);
      if (overlapY > 24 && dx > 2 && dx < 160 && (!right || dx < right.d)) right = { b, d: dx };
    }
    if (below) {
      const left = Math.max(a.x, below.b.x);
      const end = Math.min(a.x + a.w, below.b.x + below.b.w);
      gaps.push({ id: `${a.id}>${below.b.id}-y`, axis: "y", x: (left + end) / 2, y: a.y + a.h, len: below.d });
    }
    if (right) {
      const top = Math.max(a.y, right.b.y);
      const end = Math.min(a.y + a.h, right.b.y + right.b.h);
      gaps.push({ id: `${a.id}>${right.b.id}-x`, axis: "x", x: a.x + a.w, y: (top + end) / 2, len: right.d });
    }
  }
  return gaps;
}

/**
 * Baseline, x-height and cap height of each line of a heading, from the real
 * font: the metrics come from canvas text measurement, the position from
 * CSS's own half-leading rule, so the lines sit on the glyphs.
 */
function typeGuides(heading: HTMLElement, base: DOMRect): Guide[] {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return [];
  const cs = getComputedStyle(heading);
  const size = parseFloat(cs.fontSize);
  ctx.font = `560 ${size}px ${cs.fontFamily}`;
  const cap = ctx.measureText("H");
  const xh = ctx.measureText("x");
  const ascent = cap.fontBoundingBoxAscent;
  const descent = cap.fontBoundingBoxDescent;
  if (!ascent || !descent) return [];
  const lineHeight = parseFloat(cs.lineHeight) || size * 0.86;
  const out: Guide[] = [];
  const box = heading.getBoundingClientRect();
  heading.querySelectorAll<HTMLElement>(".vn-line").forEach((line, i) => {
    // .vn-line has 0.04em of padding above its line box.
    const top = line.getBoundingClientRect().top + size * 0.04;
    const baseline = top + (lineHeight - (ascent + descent)) / 2 + ascent - base.top;
    const x = box.left - base.left;
    const rows: Array<[string, number, boolean]> = [
      ["baseline", baseline, false],
      [`x-height ${Math.round(xh.actualBoundingBoxAscent)}`, baseline - xh.actualBoundingBoxAscent, true],
      [`cap ${Math.round(cap.actualBoundingBoxAscent)}`, baseline - cap.actualBoundingBoxAscent, true],
    ];
    rows.forEach(([label, y, dashed]) => out.push({ id: `g${i}-${label}`, label, x, y: Math.round(y), w: box.width, dashed }));
  });
  return out;
}

/**
 * Dev mode for the hero. It is off until the visitor turns it on (the Inspect
 * button, the I key or the command palette). Then the hero is shown the way a
 * designer's handoff tool would show it: rulers and a pixel grid, outlines with
 * real sizes, the typographic lines of the name, the space between elements,
 * and, for whatever is under the pointer, its live size, font and colour.
 * Every number is measured from the DOM as it is right now, so it is never out
 * of date.
 *
 * Elements opt in with data-measure="Label" (optional data-measure-kind of
 * "type" or "color"). Hidden from assistive tech and never takes pointer
 * events.
 */
export function HeroInspector() {
  const root = useRef<HTMLDivElement>(null);
  const hoverBox = useRef<HTMLDivElement>(null);
  const hoverChip = useRef<HTMLSpanElement>(null);
  const pinned = useInspect();
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [gaps, setGaps] = useState<Gap[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const measure = useCallback(() => {
    const section = root.current?.parentElement;
    if (!section) return;
    const base = section.getBoundingClientRect();
    const next: Box[] = [];
    let heading: HTMLElement | null = null;
    section.querySelectorAll<HTMLElement>("[data-measure]").forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden") return;
      const kind = el.dataset.measureKind;
      const box: Box = {
        id: `${el.dataset.measure}-${i}`,
        label: el.dataset.measure ?? "",
        x: Math.round(r.left - base.left),
        y: Math.round(r.top - base.top),
        w: Math.round(r.width),
        h: Math.round(r.height),
      };
      if (kind === "type") box.spec = `${familyOf(cs.fontFamily)} ${Math.round(parseFloat(cs.fontSize))}px`;
      if (kind === "color") box.swatch = hexOf(cs.backgroundColor);
      if (el.tagName === "H1") heading = el;
      next.push(box);
    });
    setBoxes(next);
    setGaps(findGaps(next));
    setGuides(heading ? typeGuides(heading, base) : []);
    setSize({ w: Math.round(base.width), h: Math.round(base.height) });
  }, []);

  // Measure again whenever the layout can have changed (including when the rail is dragged).
  useEffect(() => {
    const section = root.current?.parentElement;
    if (!section) return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(section);
    const theme = new MutationObserver(() => measure());
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    // The entrance animations nudge things for the first couple of seconds.
    const settle = window.setTimeout(measure, 2600);
    void document.fonts?.ready.then(measure);
    return () => {
      observer.disconnect();
      theme.disconnect();
      window.clearTimeout(settle);
    };
  }, [measure]);

  useEffect(() => {
    if (!pinned) return;
    const id = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(id);
  }, [pinned, measure]);

  // While it is on, outline whatever is under the pointer and say what it is, from its live styles.
  useEffect(() => {
    const section = root.current?.parentElement;
    const box = hoverBox.current;
    const chip = hoverChip.current;
    if (!pinned || !section || !box || !chip) return;

    let frame = 0;
    let clientX = -1;
    let clientY = -1;

    const hide = () => {
      box.style.opacity = "0";
    };

    const update = () => {
      frame = 0;
      const found = clientX < 0 ? null : document.elementFromPoint(clientX, clientY);
      const sr = section.getBoundingClientRect();
      const target = found instanceof HTMLElement && section.contains(found) ? found : null;
      const r = target?.getBoundingClientRect();
      // Containers that fill most of the hero are layout, not content.
      if (!target || !r || r.width * r.height > sr.width * sr.height * 0.3) {
        hide();
        return;
      }
      const cs = getComputedStyle(target);
      const letter = target.hasAttribute("data-letter");
      const hasText = letter || Array.from(target.childNodes).some((n) => n.nodeType === 3 && n.textContent?.trim());
      const lines = [`${letter ? `glyph “${target.textContent}”` : target.tagName.toLowerCase()}  ${Math.round(r.width)}×${Math.round(r.height)}`];
      if (hasText) {
        lines.push(
          `${familyOf(cs.fontFamily)} ${Math.round(parseFloat(cs.fontSize))}px / ${Math.round(parseFloat(cs.fontWeight))}  ${hexOf(cs.color) ?? ""}`.trim(),
        );
      }
      const fill = hexOf(cs.backgroundColor);
      if (fill && !hasText) lines.push(`fill ${fill}`);
      const text = lines.join("\n");
      if (chip.textContent !== text) chip.textContent = text;
      box.style.opacity = "1";
      box.style.transform = `translate(${(r.left - sr.left).toFixed(1)}px, ${(r.top - sr.top).toFixed(1)}px)`;
      box.style.width = `${r.width.toFixed(1)}px`;
      box.style.height = `${r.height.toFixed(1)}px`;
      box.dataset.below = r.top - sr.top < 90 ? "true" : "false";
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      clientX = e.clientX;
      clientY = e.clientY;
      schedule();
    };
    const onLeave = () => {
      clientX = clientY = -1;
      schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
      hide();
    };
  }, [pinned]);

  const xLabels = Array.from({ length: Math.floor(size.w / 200) + 1 }, (_, i) => i * 200);
  const yLabels = Array.from({ length: Math.floor(size.h / 200) }, (_, i) => (i + 1) * 200);

  return (
    <div ref={root} aria-hidden="true" className="inspect pointer-events-none absolute inset-0 z-30 select-none">
      <div className="absolute inset-0 font-mono text-[10px] leading-none">
        <div className="inspect-grid absolute inset-0" />
        <div className="inspect-ruler-x absolute inset-x-0 top-16 h-4" />
        <div className="inspect-ruler-y absolute inset-y-0 left-0 w-4" />
        {xLabels.map((n) => (
          <span key={`x${n}`} className="absolute top-[5rem] bg-canvas/80 px-0.5 text-accent-text" style={{ left: n + 3 }}>
            {n}
          </span>
        ))}
        {yLabels.map((n) => (
          <span key={`y${n}`} className="absolute left-4 bg-canvas/80 px-0.5 text-accent-text" style={{ top: n + 2 }}>
            {n}
          </span>
        ))}

        {boxes.map((b) => (
          <div
            key={b.id}
            className="absolute border border-dashed border-accent bg-accent/5"
            style={{ left: b.x, top: b.y, width: b.w, height: b.h }}
          >
            <span
              className={`absolute left-[-1px] flex items-center gap-1.5 bg-accent px-1.5 py-1 whitespace-nowrap text-on-accent ${
                b.y >= 76 ? "bottom-full" : "top-0"
              }`}
            >
              {b.label}
              <span>
                {b.w}×{b.h}
              </span>
              {b.spec ? <span>· {b.spec}</span> : null}
              {b.swatch ? (
                <span className="flex items-center gap-1">
                  <span className="size-2 border border-on-accent/60" style={{ background: b.swatch }} />
                  {b.swatch}
                </span>
              ) : null}
            </span>
          </div>
        ))}

        {guides.map((g) => (
          <div
            key={g.id}
            className="absolute h-0 border-t border-accent"
            style={{ left: g.x, top: g.y, width: g.w, borderTopStyle: g.dashed ? "dashed" : "solid" }}
          >
            <span className="absolute right-0 bottom-0 bg-canvas/85 px-1 py-0.5 text-accent-text">{g.label}</span>
          </div>
        ))}

        {gaps.map((g) => (
          <div
            key={g.id}
            className="absolute bg-accent"
            style={
              g.axis === "y"
                ? { left: g.x, top: g.y, width: 1, height: g.len }
                : { left: g.x, top: g.y, width: g.len, height: 1 }
            }
          >
            <span
              className={`absolute border border-accent bg-canvas px-1 py-0.5 text-accent-text ${
                g.axis === "y" ? "top-1/2 left-1 -translate-y-1/2" : "top-1 left-1/2 -translate-x-1/2"
              }`}
            >
              {Math.round(g.len)}
            </span>
          </div>
        ))}
      </div>

      <div className="inspect-hover absolute inset-0 font-mono text-[10px] leading-snug">
        <div ref={hoverBox} className="absolute top-0 left-0 border border-accent bg-accent/10 opacity-0">
          <span
            ref={hoverChip}
            className="inspect-chip absolute left-[-1px] bg-accent px-1.5 py-1 whitespace-pre text-on-accent"
          />
        </div>
      </div>
    </div>
  );
}
