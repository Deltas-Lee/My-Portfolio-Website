import { useSyncExternalStore } from "react";

/**
 * The hero's inspect mode. The attribute on <html> is the source of truth
 * (like the layout grid), so CSS can react to it and any client code can
 * flip it: the hero button, the `I` key and the command palette.
 */

const listeners = new Set<() => void>();

export function isInspecting(): boolean {
  return document.documentElement.getAttribute("data-inspect") === "on";
}

export function setInspect(on: boolean) {
  const root = document.documentElement;
  if (on) root.setAttribute("data-inspect", "on");
  else root.removeAttribute("data-inspect");
  listeners.forEach((l) => l());
}

export function toggleInspect() {
  setInspect(!isInspecting());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useInspect(): boolean {
  return useSyncExternalStore(subscribe, isInspecting, () => false);
}
