"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";
import { PaletteButton } from "@/components/palette/PaletteButton";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * The bar for screens narrower than lg. From lg up the dock does this job
 * (brand, navigation, theme, search), so the header is not rendered there.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Solid bar once the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 lg:hidden",
        scrolled || open ? "border-line bg-canvas" : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex min-h-11 items-center gap-3" aria-label={`${site.shortName}, back to top`}>
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center border border-line-strong font-display text-sm font-bold transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
          >
            D
          </span>
          <span className="hidden font-display text-[0.95rem] font-medium tracking-tight sm:inline">
            {site.shortName}
          </span>
        </a>

        <div className="flex items-center gap-2">
          <PaletteButton />
          <button
            type="button"
            className="grid size-11 place-items-center border border-dim"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-line bg-canvas">
        <ul className="mx-auto max-w-[1280px] px-5 py-3 sm:px-8">
          {site.nav.map((item, i) => (
            <li key={item.id} className="border-b border-line">
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center justify-between font-display text-xl tracking-tight"
              >
                <span>{item.label}</span>
                <span className="eyebrow">0{i + 1}</span>
              </a>
            </li>
          ))}
          <li className="flex min-h-14 items-center justify-between">
            <span className="eyebrow">Theme</span>
            <ThemeSwitcher size="lg" />
          </li>
        </ul>
      </nav>
    </header>
  );
}
