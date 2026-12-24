/**
 * Site-wide facts: identity, contact details, navigation.
 * Everything here is public information the owner has already published
 * (GitHub profile README, LinkedIn). Edit this file to change it everywhere.
 */

/**
 * The public origin, from NEXT_PUBLIC_SITE_URL. A host typed without a scheme
 * ("my-site.netlify.app", easy to do in a hosting dashboard) gets https://, and
 * a trailing slash or path is dropped. A value that still is not a URL stops the
 * build with a message that names the variable, instead of a bare "Invalid URL"
 * from deep inside the metadata code.
 */
function readSiteOrigin(value: string | undefined): string {
  const raw = value?.trim();
  if (!raw) return "http://localhost:3000";
  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withScheme).origin;
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid URL: "${raw}". Use something like https://your-domain.example`);
  }
}

export const site = {
  name: "Mahlatse Deltas Lephalala",
  /** Name as used on CVs, GitHub and LinkedIn. */
  shortName: "Deltas Lephalala",
  nameLines: ["Deltas", "Lephalala"] as const,
  identity: ["Full-Stack Engineer", "Flutter Developer"] as const,
  /** One line beside the name in the hero. Built only from the stack listed in `focus`. */
  summary: "Interfaces in Angular, React and Flutter, and the C# services behind them.",
  /** Rendered as: From <em>pixel</em> to <em>pipeline</em>. */
  headline: { before: "From", first: "pixel", between: "to", second: "pipeline" },
  focus: [
    { label: "Interfaces", value: "Angular · React · Next.js · Flutter" },
    { label: "Services", value: "C# · .NET · Node.js · REST" },
    { label: "Delivery", value: "Azure · AWS · CI/CD" },
  ],
  description:
    "Portfolio of Mahlatse Deltas Lephalala, a Johannesburg-based software engineer building full-stack web and mobile products with Angular, React, Next.js, C#, .NET and the cloud.",
  /** Shown as a status pill in the hero. Remove the pill in Hero.tsx if it stops being true. */
  availability: "Open to new roles",
  location: "Johannesburg, South Africa",
  timeZone: "Africa/Johannesburg",
  /** Public origin. Set NEXT_PUBLIC_SITE_URL in production; falls back to localhost. */
  url: readSiteOrigin(process.env.NEXT_PUBLIC_SITE_URL),
  contact: {
    email: "deltaslep@gmail.com",
    linkedin: "https://www.linkedin.com/in/deltas-lee/",
    github: "https://github.com/Deltas-Lee",
  },
  nav: [
    { id: "stack", label: "Stack" },
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
