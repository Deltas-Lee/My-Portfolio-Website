"use client";

import { CornerDownLeft, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { layers } from "@/data/layers";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { toggleInspect } from "@/lib/inspect-store";
import { setSkill, useSkill } from "@/lib/skill-store";
import { themes } from "@/lib/theme-config";
import { setTheme, toggleGrid } from "@/lib/theme-store";

export const OPEN_PALETTE_EVENT = "palette:open";

interface Item {
  id: string;
  group: string;
  label: string;
  hint?: string;
  run: () => void;
}

function go(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

/**
 * Ctrl/Cmd+K. Built on the native <dialog>, so focus trapping, Escape and
 * the inert background come from the browser. The search field is a
 * combobox over a listbox; arrow keys move, Enter runs.
 */
export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const selected = useSkill();

  const items = useMemo<Item[]>(() => {
    const nav = site.nav.map((n) => ({
      id: `go-${n.id}`,
      group: "Go to",
      label: n.label,
      run: () => go(n.id),
    }));
    const themeItems = themes.map((t) => ({
      id: `theme-${t.id}`,
      group: "Theme",
      label: t.label,
      hint: t.hint,
      run: () => setTheme(t.id),
    }));
    const actions: Item[] = [
      {
        id: "copy-email",
        group: "Action",
        label: "Copy email address",
        hint: site.contact.email,
        run: () => void navigator.clipboard?.writeText(site.contact.email),
      },
      {
        id: "open-linkedin",
        group: "Action",
        label: "Open LinkedIn",
        run: () => window.open(site.contact.linkedin, "_blank", "noopener,noreferrer"),
      },
      {
        id: "open-github",
        group: "Action",
        label: "Open GitHub",
        run: () => window.open(site.contact.github, "_blank", "noopener,noreferrer"),
      },
      { id: "grid", group: "Action", label: "Toggle layout grid", hint: "Show the 12-column grid", run: toggleGrid },
      {
        id: "inspect",
        group: "Action",
        label: "Toggle inspect mode",
        hint: "Measure the hero like a design tool",
        run: () => {
          go("top");
          toggleInspect();
        },
      },
    ];
    if (selected) {
      actions.unshift({ id: "clear-filter", group: "Action", label: "Clear technology filter", run: () => setSkill(null) });
    }
    const filters = layers.flatMap((layer) =>
      layer.technologies.map((t) => ({
        id: `filter-${t.id}`,
        group: "Used where?",
        label: t.name,
        hint: layer.name,
        run: () => {
          setSkill(t.id);
          go("stack");
        },
      })),
    );
    return [...nav, ...themeItems, ...actions, ...filters];
  }, [selected]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.group} ${i.label} ${i.hint ?? ""}`.toLowerCase().includes(q));
  }, [items, query]);

  function open() {
    const d = dialog.current;
    if (!d || d.open) return;
    setQuery("");
    setActive(0);
    d.showModal();
    document.documentElement.style.overflow = "hidden";
  }

  function close() {
    dialog.current?.close();
  }

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const d = dialog.current;
        if (d?.open) d.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, open);
    };
  }, []);

  // Keep the highlighted option in view while arrowing through a long list.
  useEffect(() => {
    list.current?.querySelector(`#palette-opt-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function run(item: Item | undefined) {
    if (!item) return;
    close();
    window.setTimeout(item.run, 40);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(results.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Command palette"
      onClose={() => {
        document.documentElement.style.overflow = "";
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      className="m-0 mx-auto mt-[12vh] w-[min(40rem,calc(100vw-1.5rem))] border border-line-strong bg-raised p-0 text-fg shadow-2xl backdrop:bg-canvas/70 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search aria-hidden="true" className="size-4 shrink-0 text-dim" />
        <input
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-autocomplete="list"
          aria-activedescendant={results.length > 0 ? `palette-opt-${active}` : undefined}
          aria-label="Search commands"
          placeholder="Go to, switch theme, find where I used a technology…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          autoComplete="off"
          spellCheck={false}
          className="min-h-14 w-full bg-transparent text-base text-fg outline-none placeholder:text-dim"
        />
        <kbd className="hidden shrink-0 border border-line-strong px-1.5 py-0.5 font-mono text-[0.7rem] text-dim sm:block">
          Esc
        </kbd>
      </div>

      <ul id="palette-list" ref={list} role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
        {results.map((item, i) => (
          <li
            key={item.id}
            id={`palette-opt-${i}`}
            role="option"
            aria-selected={i === active}
            onMouseMove={() => setActive(i)}
            onClick={() => run(item)}
            className={cn(
              "flex min-h-11 cursor-pointer items-center justify-between gap-4 px-3 py-2",
              i === active ? "bg-accent text-on-accent" : "text-fg",
            )}
          >
            <span className="flex min-w-0 items-baseline gap-3">
              <span
                className={cn(
                  "w-24 shrink-0 font-mono text-[0.68rem] tracking-wider uppercase",
                  i === active ? "text-on-accent" : "text-dim",
                )}
              >
                {item.group}
              </span>
              <span className="truncate">{item.label}</span>
            </span>
            {i === active ? (
              <CornerDownLeft aria-hidden="true" className="size-4 shrink-0" />
            ) : item.hint ? (
              <span className="hidden truncate text-sm text-dim sm:block">{item.hint}</span>
            ) : null}
          </li>
        ))}
      </ul>
      {results.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-mute">Nothing matches &ldquo;{query}&rdquo;.</p>
      ) : null}
      <p role="status" className="sr-only">
        {results.length} {results.length === 1 ? "result" : "results"}
      </p>
    </dialog>
  );
}
