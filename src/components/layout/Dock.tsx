import { DockNav } from "@/components/layout/DockNav";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";
import { Glance } from "@/components/hero/Glance";
import { LocalTime } from "@/components/hero/LocalTime";
import { PaletteButton } from "@/components/palette/PaletteButton";
import { site } from "@/data/site";
import { cssVars } from "@/lib/css-vars";

/**
 * From lg up, a plane fixed to the left edge of the screen that stays with the
 * reader: who this is, search, where to go (and where you are), where he is
 * now, the time in Johannesburg, and the theme switch. Below lg it is hidden
 * and the header and the stacked hero do the same jobs. Its width is --dock-w; see
 * DockResizer and the dock block in globals.css.
 */
export function Dock() {
  return (
    <div className="dock on-plane">
      <div className="dock-inner">
        <a
          href="#top"
          aria-label={`${site.shortName}, back to top`}
          className="rise group flex min-h-11 items-center gap-3"
          style={cssVars({ "--i": 0 })}
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center border border-line-strong font-display text-sm font-bold transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
          >
            D
          </span>
          <span className="font-display text-[0.95rem] font-medium tracking-tight">{site.shortName}</span>
        </a>

        <div className="rise mt-5 [@media(max-height:800px)]:mt-3" style={cssVars({ "--i": 1 })}>
          <PaletteButton variant="wide" className="w-full" />
        </div>

        <div className="rise mt-8 [@media(max-height:800px)]:mt-5" style={cssVars({ "--i": 2 })}>
          <DockNav />
        </div>

        <Glance compact id="glance-dock" className="mt-8 [@media(max-height:800px)]:mt-5" />

        {/* Pushed to the bottom; the clock is the first thing to go on a short screen. */}
        <div className="mt-auto">
          <div className="rise pt-8 [@media(max-height:840px)]:hidden" style={cssVars({ "--i": 6 })}>
            <LocalTime large />
          </div>
          <div className="rise mt-6 [@media(max-height:800px)]:mt-4" style={cssVars({ "--i": 7 })}>
            <ThemeSwitcher className="-ml-1.5" />
          </div>
        </div>
      </div>
      <span aria-hidden="true" className="dock-ruler" />
    </div>
  );
}
