# Deltas Portfolio Website

Portfolio of Mahlatse Deltas Lephalala, full-stack engineer and Flutter developer.

Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Motion and Lucide icons.

## Run it

```powershell
pnpm install
pnpm dev          # http://localhost:3000
```

```powershell
pnpm build        # production build
pnpm start        # serve the production build
pnpm lint         # ESLint
pnpm typecheck    # tsc --noEmit
```

pnpm installs from the public npm registry. That is set per project in `pnpm-workspace.yaml` (and `.npmrc`), so a private registry configured on your machine does not get in the way.

## What it does

- **Variable-font name.** The hero name is set in Bricolage Grotesque; each letter's weight and width follow the pointer. Off under `prefers-reduced-motion`.
- **Side dock.** From the `lg` breakpoint up, a solid panel is pinned to the left edge on every section, not only the hero. It holds the brand, the search button (it opens the command palette), a numbered section index with scroll-spy (an orange bar marks where you are), the at-a-glance rows, a live Johannesburg clock and the theme switcher. The "Open to new roles" pill (`availability` in `site.ts`) is not in the dock; it shows at the top of the hero below `lg`. Each theme has its own panel colour (`--c-plane*` in `globals.css`), and the `.on-plane` class remaps the text tokens inside it so contrast holds in all three. Below `lg` there is no dock: the header returns and the at-a-glance rows stack under the hero's buttons.
- **Resizable dock.** The dock's edge is a resize handle (`DockResizer.tsx`), like a panel in a dev tool: drag it, or focus it and use the arrow keys (`Shift` for bigger steps, `Home`/`End` for the limits, `Enter` or a double-click to reset). The content column, the name and the rows in the dock all reflow from the new width (container queries). The width is remembered in `localStorage` (`dock`) and applied before first paint, so a reload does not jump. The handle is a `role="separator"` with `aria-valuenow`/`min`/`max`; its only side effect is one custom property, `--dock-user`, and the limits live in CSS (`--dock-min`, `--dock-max`), so the layout cannot disagree with the numbers. On short screens the dock gives way in steps so nothing is cut off: under 840 px high it drops the clock, under 800 px it tightens its spacing, and under 680 px it tightens it again.
- **The hero is the name.** The name is set as large as the column and the screen allow (`--name` in `Hero.tsx`: the smaller of the column width and the screen height minus what the rest of the hero needs). When the column is wide enough (48 rem), the role and one line about the work (`summary` in `site.ts`) sit in the space to the right of "Deltas", sized from the same `--name` so they can never sit under the letters as they swell; narrower, only the role shows, above the name. Under the name come the pitch and two buttons. Along the bottom, a pipeline strip draws the stack from interface to delivery (square, rounded square, circle), with the line between the stages drawn in on load; each stage links to the Stack section.
- **Inspect mode.** The hero is built like a product screen, and it has a dev mode that is off until you turn it on with `I`, the Inspect button or the command palette. Then the hero shows pixel grid, rulers, outlines with real sizes, the space between elements, and the baseline, x-height and cap height of the name, drawn from the actual font. Whatever is under the pointer is outlined and described from its live styles (size, font, weight, colour), down to a single letter. Every number is measured from the DOM, so it cannot go stale, and it re-measures when the dock is resized. The overlay never takes pointer events and is hidden from assistive tech and from find-in-page while it is off.
- **At a glance.** Three rows (current role, freelance work, degree) that link to their sections. They are read from `journey.ts` and `credentials.ts`, so the dock never says more than the sections below it. When the dock is narrower than about 19 rem the labels stack above the titles and the stack lines are hidden, so the rows stay short.
- **Stack index.** Choose a technology and the projects, roles and credentials that use it light up; everything else fades. The links come from the `tech` ids on the data files, so the page cannot claim more than the content says.
- **Command palette.** `Ctrl`/`⌘` + `K` (or the Search button in the dock or header): jump to a section, switch theme, copy the email, open LinkedIn or GitHub, filter by technology, toggle the layout grid.
- **Three themes.** Ink (dark), Paper (warm beige) and Cobalt (cool light). The first visit follows the system preference; the choice is stored and applied before first paint, so there is no flash.
- **Layout grid.** A 12-column overlay, toggled from the palette.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/*.ts` | **All content.** Identity, contact and navigation (`site.ts`), technologies by layer (`layers.ts`), projects (`work.ts`), roles (`journey.ts`), education and certifications (`credentials.ts`). `evidence.ts` derives the stack index links from those files. Dates and links are one-line edits. |
| `src/components/sections` | One component per section: Hero, Stack, Work, Experience, Education, Contact. |
| `src/components/hero` | The variable-font name, the at-a-glance rows, the local-time readout and the opt-in inspect mode (`HeroInspector.tsx`). |
| `src/components/layout` | The side dock (`Dock.tsx`, `DockNav.tsx`, `DockResizer.tsx`), the mobile header, the footer, the theme switcher. |
| `src/components/stack`, `work`, `experience`, `education` | The interactive lists inside each section. |
| `src/components/palette` | The command palette and its Search button. |
| `src/lib` | Theme, stack-filter and inspect stores, the scroll-spy hook, the pre-paint script for theme and dock width (`theme-config.ts`), small helpers. |
| `src/app/globals.css` | Theme tokens, base styles, keyframes, reduced-motion rules. |

## Themes and contrast

Components never use raw colours. They use semantic tokens (`canvas`, `fg`, `mute`, `accent`, `on-accent`, `accent-text`, `accent-large`, …), and each theme assigns its own values in `globals.css` under `[data-theme="…"]`. To add a theme, add a block there and an entry in `src/lib/theme-config.ts`.

Every text pair meets WCAG AA in all three themes. The rules that keep it that way:

- `accent` is for fills; text on it uses `on-accent`.
- Small accent-coloured text, strokes and focus rings use `accent-text`.
- `accent-large` is only for display-size text (the hero name, section titles).

The check was a script run on the live page in each theme, with every project row expanded: it walks every text node, resolves its real background and opacity, and compares against 4.5:1 (3:1 for large text). Re-run it after changing any colour.

## Configuration

Set the public origin in production so canonical URLs, Open Graph, the sitemap and `robots.txt` point at the real domain:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

See `.env.example`. A bare host (`your-domain.example`) also works: `https://` is added, and any path or trailing slash is dropped. A value that is not a URL stops the build with a message naming the variable. Without it the site falls back to `http://localhost:3000`.

## Notes

- Motion respects `prefers-reduced-motion`: the name stops reacting to the pointer, entrance animations and smooth scrolling are removed, and every element shows in its final state.
- On Netlify, the edge inserts a newline and an HTML comment into `<head>` when it serves a browser. React 19 reads the stray newline as a hydration mismatch (error #418), drops the server HTML and loses `data-theme`. The pre-paint script in `theme-config.ts` removes whitespace-only text nodes from `<head>` before React hydrates, so the page hydrates normally. If the console shows #418 after a deploy, check that first.
- The case-study visuals are illustrations, not screenshots, and are labelled as such. The enterprise entry intentionally shows no confidential detail.
- The LexisNexis start date in `src/data/journey.ts` follows the owner's CV (March 2022). Change `period` there if a different date is intended.
- `availability` in `src/data/site.ts` drives the "Open to new roles" pill in the hero. Delete it to remove the pill.
- `AGENTS.md` is generated by Next.js, not hand-written.
