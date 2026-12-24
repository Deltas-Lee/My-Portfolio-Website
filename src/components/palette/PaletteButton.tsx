"use client";

import { Search } from "lucide-react";
import { useSyncExternalStore } from "react";
import { OPEN_PALETTE_EVENT } from "@/components/palette/CommandPalette";
import { cn } from "@/lib/cn";

function openPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}

// The platform never changes, so there is nothing to subscribe to; this only
// lets the server render "Ctrl" and the client swap in the right key.
const subscribeNever = () => () => {};
const getModKey = () => (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? "⌘" : "Ctrl");

/** Opens the command palette. `icon` is the header's square button; `wide` is the dock's labelled one. */
export function PaletteButton({ variant = "icon", className }: { variant?: "icon" | "wide"; className?: string }) {
  const modKey = useSyncExternalStore(subscribeNever, getModKey, () => "Ctrl");
  return (
    <button
      type="button"
      onClick={openPalette}
      aria-label="Open command palette"
      aria-keyshortcuts="Control+K Meta+K"
      className={cn(
        "inline-flex items-center border border-dim text-[0.85rem] text-mute transition-colors hover:border-accent-text hover:text-accent-text",
        variant === "icon" ? "size-11 justify-center" : "h-10 flex-1 justify-between gap-2.5 px-3",
        className,
      )}
    >
      <span className="inline-flex min-w-0 items-center gap-2.5">
        <Search aria-hidden="true" className="size-4 shrink-0" />
        {variant === "wide" ? <span className="truncate">Search</span> : null}
      </span>
      {variant === "wide" ? <kbd className="shrink-0 font-mono text-[0.72rem] whitespace-nowrap">{modKey} K</kbd> : null}
    </button>
  );
}
