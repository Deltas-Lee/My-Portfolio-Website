"use client";

import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/use-active-section";

const ids = site.nav.map((item) => item.id);

/** The page's table of contents, in the dock. The section in view is marked. */
export function DockNav() {
  const active = useActiveSection(ids);
  return (
    <nav aria-label="Primary">
      <ul className="border-t border-line">
        {site.nav.map((item, i) => {
          const current = active === item.id;
          return (
            <li key={item.id} className="border-b border-line">
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                className="group relative flex min-h-10 items-center gap-4 py-1.5 pl-3 [@media(max-height:800px)]:min-h-9 [@media(max-height:800px)]:py-1 [@media(max-height:680px)]:min-h-8!"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-2 left-0 w-[3px] origin-center bg-accent transition-transform duration-500 ease-expo",
                    current ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <span className={cn("eyebrow w-5 transition-colors", current ? "text-accent-text" : "")}>0{i + 1}</span>
                <span
                  className={cn(
                    "font-display text-[1.05rem] font-medium tracking-[-0.01em] transition-colors duration-300 group-hover:text-fg",
                    current ? "text-fg" : "text-mute",
                  )}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
