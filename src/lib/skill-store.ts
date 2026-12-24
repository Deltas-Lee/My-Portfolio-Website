import { useSyncExternalStore } from "react";

/**
 * The technology currently selected in the Stack section. Projects,
 * roles and credentials read it to highlight where it was used. Held
 * outside React so sections that never render together still agree.
 */

let selected: string | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export function setSkill(id: string | null) {
  if (id === selected) return;
  selected = id;
  emit();
}

export function toggleSkill(id: string) {
  setSkill(selected === id ? null : id);
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSkill(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => selected,
    () => null,
  );
}
