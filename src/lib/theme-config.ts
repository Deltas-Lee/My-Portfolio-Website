/** Shared by the server (inline script) and the client (switcher). No React in here. */

/** `swatch` is [background, accent], only used to draw the switcher buttons. */
export const themes = [
  { id: "ink", label: "Ink", hint: "Dark, warm black with orange", swatch: ["#110f0d", "#ff6b1a"] },
  { id: "paper", label: "Paper", hint: "Warm beige with orange", swatch: ["#f4ecdf", "#f26a1e"] },
  { id: "cobalt", label: "Cobalt", hint: "Cool light with blue", swatch: ["#eef0f7", "#3b4bff"] },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

export const THEME_KEY = "theme";

export function isTheme(value: unknown): value is ThemeId {
  return themes.some((t) => t.id === value);
}

/** The dock's width in px, stored by the drag handle (DockResizer.tsx). */
export const DOCK_KEY = "dock";

/**
 * Runs in <head> before first paint so the page never flashes the wrong
 * theme, or the dock the wrong width. Stored choice wins; otherwise follow
 * the system preference. CSS clamps the dock width, so a stale value is safe.
 */
export const themeScript = `(function(){var d=document.documentElement,t,w;try{t=localStorage.getItem("${THEME_KEY}");w=parseInt(localStorage.getItem("${DOCK_KEY}"),10)}catch(e){}if(t!=="ink"&&t!=="paper"&&t!=="cobalt"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"paper":"ink"}d.setAttribute("data-theme",t);if(w>=100&&w<=2000)d.style.setProperty("--dock-user",w+"px")})();`;
