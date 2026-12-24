"use client";

import { useEffect, useRef, useState } from "react";
import { DOCK_KEY } from "@/lib/theme-config";

const STEP = 16;
const STEP_LARGE = 64;

type Probe = "dock" | "min" | "max";

/**
 * The drag handle on the edge of the dock. It resizes the dock like a panel
 * in a dev tool, and the whole page reflows around it: the content column pads
 * itself by --dock-w, the hero name is sized from its column, and the rows in
 * the dock pick their layout from the dock's own width (container queries).
 * The width is remembered, and applied before first paint (see themeScript).
 *
 * The handle only ever writes one custom property, --dock-user, on <html>. The
 * limits live in CSS (--dock-min, --dock-max); three zero-height probes with
 * those widths let this component read them back, so the numbers here can
 * never disagree with the layout. Mouse, touch and keyboard all work.
 */
export function DockResizer() {
  const grip = useRef<HTMLDivElement>(null);
  const probes = useRef<Record<Probe, HTMLSpanElement | null>>({ dock: null, min: null, max: null });
  const drag = useRef<{ startX: number; startWidth: number } | null>(null);
  const [range, setRange] = useState<{ now: number; min: number; max: number } | null>(null);

  const read = () => {
    const { dock, min, max } = probes.current;
    if (!dock || !min || !max) return null;
    return {
      now: Math.round(dock.getBoundingClientRect().width),
      min: Math.round(min.getBoundingClientRect().width),
      max: Math.round(max.getBoundingClientRect().width),
    };
  };

  useEffect(() => {
    const els = Object.values(probes.current).filter((el): el is HTMLSpanElement => el !== null);
    const sync = () => {
      const next = read();
      if (next) setRange((prev) => (prev && prev.now === next.now && prev.min === next.min && prev.max === next.max ? prev : next));
    };
    // Fires once on observe, then on window resize and on every change of --dock-user.
    const observer = new ResizeObserver(sync);
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const store = (value: string | null) => {
    try {
      if (value === null) localStorage.removeItem(DOCK_KEY);
      else localStorage.setItem(DOCK_KEY, value);
    } catch {
      // Private mode: the width just will not be remembered.
    }
  };
  /** Ask for a width; the CSS clamp keeps it inside the limits. */
  const request = (px: number) => document.documentElement.style.setProperty("--dock-user", `${Math.round(px)}px`);
  /** Remember the width that is actually showing, not the one that was asked for. */
  const remember = () => {
    const now = read()?.now;
    if (now !== undefined) store(String(now));
  };
  const reset = () => {
    document.documentElement.style.removeProperty("--dock-user");
    store(null);
  };
  const mark = (clientY: number) => {
    const el = grip.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gy", `${Math.min(Math.max(clientY - r.top, 40), r.height - 40)}px`);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const now = read()?.now;
    if (now === undefined) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startX: e.clientX, startWidth: now };
    e.currentTarget.setAttribute("data-drag", "");
    mark(e.clientY);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    mark(e.clientY);
    if (drag.current) request(drag.current.startWidth + e.clientX - drag.current.startX);
  };
  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current) remember();
    drag.current = null;
    e.currentTarget.removeAttribute("data-drag");
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const now = read()?.now;
    if (now === undefined) return;
    const step = e.shiftKey ? STEP_LARGE : STEP;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") request(now + step);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") request(now - step);
    else if (e.key === "Home") request(0);
    else if (e.key === "End") request(9999);
    else if (e.key === "Enter" || e.key === "Escape") {
      reset();
      e.preventDefault();
      return;
    } else return;
    e.preventDefault();
    remember();
  };

  const probe = (name: Probe, cssVar: string) => (
    <span
      ref={(el) => void (probes.current[name] = el)}
      className="absolute top-0 left-0 h-0"
      style={{ width: `var(${cssVar})` }}
    />
  );

  return (
    <>
      {/* Zero-height probes: their widths are the live dock width and its limits. */}
      <div aria-hidden="true" className="pointer-events-none fixed top-0 left-0 hidden h-0 w-0 lg:block">
        {probe("dock", "--dock-w")}
        {probe("min", "--dock-min")}
        {probe("max", "--dock-max")}
      </div>
      <div
        ref={grip}
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize the side panel"
        aria-valuemin={range?.min}
        aria-valuemax={range?.max}
        aria-valuenow={range?.now}
        aria-valuetext={range ? `${range.now} pixels wide` : undefined}
        tabIndex={0}
        className="dock-grip"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onLostPointerCapture={onPointerEnd}
        onDoubleClick={reset}
        onKeyDown={onKeyDown}
      >
        <span aria-hidden="true" className="dock-grip-marker">
          <span className="dock-grip-chip">← {range ? range.now : "—"}px →</span>
        </span>
      </div>
    </>
  );
}
