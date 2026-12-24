import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div>
          <p className="font-display text-lg font-medium tracking-tight">{site.name}</p>
          <p className="mt-1 text-sm text-dim">
            &copy; {year} &middot; {site.location}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-dim">
            Built with Next.js, TypeScript, Tailwind and Motion. Three themes, a command palette (press{" "}
            <kbd className="border border-line-strong px-1.5 py-0.5 font-mono text-xs text-mute">Ctrl K</kbd>), no
            trackers.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-8 text-sm text-mute">
          <a
            className="inline-flex min-h-11 items-center transition-colors hover:text-accent-text"
            href={site.contact.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            className="inline-flex min-h-11 items-center transition-colors hover:text-accent-text"
            href={site.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-accent-text" href="#top">
            Back to top
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
