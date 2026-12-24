import { useSyncExternalStore } from "react";
import { THEME_KEY, isTheme, themes, type ThemeId } from "@/lib/theme-config";

/** Client-side theme state. The attribute on <html> is the source of truth. */

const listeners = new Set<() => void>();

function readTheme(): ThemeId {
  const value = document.documentElement.getAttribute("data-theme");
  return isTheme(value) ? value : "ink";
}

export function setTheme(id: ThemeId) {
  document.documentElement.setAttribute("data-theme", id);
  try {
    localStorage.setItem(THEME_KEY, id);
  } catch {
    // Private mode or storage disabled: the choice just lasts for this visit.
  }
  listeners.forEach((l) => l());
}

export function cycleTheme() {
  const index = themes.findIndex((t) => t.id === readTheme());
  setTheme(themes[(index + 1) % themes.length].id);
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTheme(): ThemeId {
  return useSyncExternalStore(subscribe, readTheme, () => "ink");
}

export function toggleGrid() {
  const root = document.documentElement;
  if (root.getAttribute("data-grid") === "on") root.removeAttribute("data-grid");
  else root.setAttribute("data-grid", "on");
}
