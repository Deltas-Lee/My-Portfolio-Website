"use client";

import { ScanSearch } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/cn";
import { toggleInspect, useInspect } from "@/lib/inspect-store";

/** True when the key press is going to a text field, so shortcuts stay out of the way. */
function typingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
}

/** Pins the hero's inspect overlay on. The `I` key does the same. */
export function InspectToggle({ className }: { className?: string }) {
  const on = useInspect();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "i" || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (typingTarget(e.target) || document.querySelector("dialog[open]")) return;
      toggleInspect();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleInspect}
      aria-pressed={on}
      aria-keyshortcuts="I"
      className={cn(
        "inline-flex h-10 items-center gap-2.5 border px-3.5 text-[0.85rem] transition-colors",
        on
          ? "border-accent bg-accent text-on-accent"
          : "border-dim text-mute hover:border-accent-text hover:text-accent-text",
        className,
      )}
    >
      <ScanSearch aria-hidden="true" className="size-4" />
      Inspect
      <kbd className="hidden font-mono text-[0.72rem] opacity-80 lg:inline">I</kbd>
    </button>
  );
}
