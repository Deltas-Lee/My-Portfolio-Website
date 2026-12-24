import { ArrowUpRight, MapPin } from "lucide-react";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { Accent, Section } from "@/components/ui/Section";
import { site } from "@/data/site";

const links = [
  { label: "LinkedIn", href: site.contact.linkedin, handle: "in/deltas-lee" },
  { label: "GitHub", href: site.contact.github, handle: "Deltas-Lee" },
] as const;

export function Contact() {
  return (
    <Section
      id="contact"
      number="05"
      label="Contact"
      title={
        <>
          Let&rsquo;s <Accent>talk</Accent>.
        </>
      }
    >
      <p className="text-lg text-mute">Have a role or a project in mind? Get in touch.</p>

      <a
        href={`mailto:${site.contact.email}`}
        className="group mt-5 inline-block py-2 font-display text-[clamp(1.7rem,5.6vw,4.6rem)] leading-tight font-semibold tracking-[-0.04em] break-all"
      >
        <span className="bg-gradient-to-r from-accent-text to-accent-text bg-[length:0%_3px] bg-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-expo group-hover:bg-[length:100%_3px] group-focus-visible:bg-[length:100%_3px]">
          {site.contact.email}
        </span>
      </a>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={`mailto:${site.contact.email}`}
          className="group inline-flex min-h-12 items-center gap-3 bg-accent px-6 text-[0.95rem] font-medium text-on-accent transition-colors duration-300 hover:bg-fg hover:text-canvas"
        >
          Start a conversation
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
        <CopyEmail email={site.contact.email} />
      </div>

      <ul className="mt-16 grid border-t border-line-strong sm:grid-cols-2 sm:gap-x-8">
        {links.map((l) => (
          <li key={l.label} className="border-b border-line-strong">
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-20 items-center justify-between gap-4 py-4 transition-colors duration-300 hover:text-accent-text"
            >
              <span>
                <span className="eyebrow block">{l.label}</span>
                <span className="mt-2 block font-display text-2xl tracking-tight">{l.handle}</span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-6 text-mute transition-all duration-300 ease-expo group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-text"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center gap-3 text-sm text-mute">
        <MapPin aria-hidden="true" className="size-4 text-accent-text" />
        {site.location}
      </p>
    </Section>
  );
}
