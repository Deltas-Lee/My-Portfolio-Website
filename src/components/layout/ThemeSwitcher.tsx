"use client";

import { setTheme, useTheme } from "@/lib/theme-store";
import { themes } from "@/lib/theme-config";
import { cn } from "@/lib/cn";

/** Three swatches. The pressed one is the theme in use. */
export function ThemeSwitcher({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const current = useTheme();
  return (
    <div role="group" aria-label="Colour theme" className={cn("flex items-center gap-1", className)}>
      {themes.map((t) => {
        const active = current === t.id;
        return (
          <button
            key={t.id}
            type="button"
            aria-pressed={active}
            aria-label={`${t.label} theme`}
            title={`${t.label}: ${t.hint}`}
            onClick={() => setTheme(t.id)}
            className={cn(
              "grid place-items-center transition-colors",
              size === "lg" ? "size-11" : "size-8",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "block size-5 rounded-full border transition-all duration-300",
                active ? "scale-110 border-fg ring-2 ring-accent-text ring-offset-2 ring-offset-canvas" : "border-line-strong",
              )}
              style={{ background: `linear-gradient(135deg, ${t.swatch[0]} 50%, ${t.swatch[1]} 50%)` }}
            />
          </button>
        );
      })}
    </div>
  );
}
