import { Fragment } from "react";
import { Glance } from "@/components/hero/Glance";
import { HeroInspector } from "@/components/hero/HeroInspector";
import { InspectToggle } from "@/components/hero/InspectToggle";
import { LocalTime } from "@/components/hero/LocalTime";
import { VariableName } from "@/components/hero/VariableName";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/data/site";
import { cssVars } from "@/lib/css-vars";

/**
 * The hero is the name. From lg up, the status, the where-he-is-now rows, the
 * clock and the navigation live in the dock on the left (see Dock.tsx), so this
 * column is only the name, the pitch, the calls to action and, along the
 * bottom, the stack as a pipeline. Below lg there is no dock: it is one column
 * in reading order (status, name, pitch, the rows) and the header does the
 * navigating.
 */
export function Hero() {
  const { before, first, between, second } = site.headline;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden pt-16 lg:pt-0">
      <div className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center px-5 pt-10 pb-10 sm:px-8 lg:px-12">
        <p
          data-measure="Status"
          className="rise mb-8 inline-flex items-center gap-3 self-start border border-line-strong px-3.5 py-2 text-sm lg:hidden"
          style={cssVars({ "--i": 0 })}
        >
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {site.availability}
        </p>

        <div className="min-w-0 @container">
          {/* `--name` is the size of the name: from the width of the column and the
              height of the screen. The brief beside it reads the same value, so it
              sits in the space the name leaves and never under the swell. */}
          <div className="relative flex flex-col [--name:clamp(3.4rem,min(calc(100cqw/3.55),calc((100svh_-_350px)/1.8)),24rem)]">
            <VariableName lines={site.nameLines} label={site.shortName} />

            {/* Narrow column (under 48rem): the role sits above the name and nothing else. Wide
                column: it moves into the empty space to the right of "Deltas", with
                one line about the work under it. */}
            <div
              className="rise order-first mb-8 @min-[48rem]:absolute @min-[48rem]:top-[calc(var(--name)*0.12)] @min-[48rem]:right-0 @min-[48rem]:order-none @min-[48rem]:mb-0 @min-[48rem]:w-[calc(100cqw-2.6*var(--name))] @min-[48rem]:max-w-[24rem] @min-[48rem]:border-t @min-[48rem]:border-line-strong @min-[48rem]:pt-4"
              style={cssVars({ "--i": 1 })}
            >
              <p
                data-measure="Role"
                data-measure-kind="type"
                className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-mute @min-[48rem]:flex-col @min-[48rem]:items-start @min-[48rem]:gap-y-1.5"
              >
                {site.identity.map((part, i) => (
                  <span key={part} className="flex items-center gap-3">
                    {i > 0 ? (
                      <span aria-hidden="true" className="text-accent-text @min-[48rem]:hidden">
                        /
                      </span>
                    ) : null}
                    {part}
                  </span>
                ))}
              </p>
              <p
                data-measure="Summary"
                data-measure-kind="type"
                className="mt-4 hidden text-[clamp(1.05rem,1.3vw,1.3rem)] leading-snug text-balance text-fg @min-[48rem]:block"
              >
                {site.summary}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex min-w-0 flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <p
            data-measure="Tagline"
            data-measure-kind="type"
            className="rise font-display text-[clamp(1.9rem,3.4vw,3.2rem)] leading-tight font-medium tracking-[-0.025em]"
            style={cssVars({ "--i": 5 })}
          >
            {before} <em className="font-serif font-normal text-accent-large italic">{first}</em> {between}{" "}
            <em className="font-serif font-normal text-accent-large italic">{second}</em>.
          </p>
          <div className="rise flex flex-wrap gap-3" style={cssVars({ "--i": 6 })}>
            <ButtonLink href="#work" down measure="Button">
              See the work
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost" measure="Button">
              Get in touch
            </ButtonLink>
          </div>
        </div>

        <Glance id="glance-hero" className="mt-12 lg:hidden" />
      </div>

      <div className="rise border-t border-line" style={cssVars({ "--i": 8 })}>
        <div className="mx-auto grid w-full max-w-[1500px] gap-6 px-5 py-6 sm:px-8 md:grid-cols-[1fr_auto] md:items-end md:gap-10 lg:px-12">
          <ol aria-label="The stack, from interface to delivery" data-measure="Stack summary" className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-3">
            {site.focus.map((item, i) => (
              <li key={item.label} className="pipeline-stage" style={cssVars({ "--i": i })}>
                <span aria-hidden="true" className="pipeline-node" />
                <a href="#stack" className="group block w-fit max-w-full">
                  <p className="font-display text-xl leading-none font-medium tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent-text">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm text-balance text-mute">
                    {item.value.split(" · ").map((tech, n, all) => (
                      <Fragment key={tech}>
                        <span className="whitespace-nowrap">
                          {tech}
                          {n < all.length - 1 ? " ·" : ""}
                        </span>{" "}
                      </Fragment>
                    ))}
                  </p>
                </a>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div className="lg:hidden">
              <LocalTime />
            </div>
            <InspectToggle />
          </div>
        </div>
      </div>

      <HeroInspector />
    </section>
  );
}
