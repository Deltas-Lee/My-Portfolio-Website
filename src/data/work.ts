/**
 * Projects. One sentence each on purpose; the stack and the link do the
 * rest. The enterprise entry deliberately carries no confidential detail.
 */

export type CaseVisual = "delrity" | "mzansi" | "lexis";

export interface CaseStudy {
  id: string;
  index: string;
  name: string;
  kind: string;
  visual: CaseVisual;
  summary: string;
  /** Technologies as displayed, including ones that are not skills-map entries. */
  stack: readonly string[];
  /** Ids from layers.ts, used by the skills filter. */
  tech: readonly string[];
  link: { href: string; label: string };
  note?: string;
}

export const caseStudies: readonly CaseStudy[] = [
  {
    id: "delrity",
    index: "01",
    name: "Delrity",
    kind: "Project",
    visual: "delrity",
    summary: "A platform that helps businesses set up and manage their online presence from ready-made templates.",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Supabase"],
    tech: ["nextjs", "react", "typescript", "prisma", "postgresql", "supabase"],
    link: { href: "https://delrity.com", label: "delrity.com" },
  },
  {
    id: "mzansi-webapps",
    index: "02",
    name: "Mzansi WebApps",
    kind: "Freelance",
    visual: "mzansi",
    summary: "Freelance mobile and web apps for a South African software business serving small companies.",
    stack: ["Flutter", "Dart", "Next.js", "TypeScript"],
    tech: ["flutter", "nextjs", "typescript"],
    link: { href: "https://mzansiwebapps.co.za", label: "mzansiwebapps.co.za" },
  },
  {
    id: "lexis-plus-france",
    index: "03",
    name: "Lexis+ France",
    kind: "Professional",
    visual: "lexis",
    summary: "Full-stack engineering on a legal research platform at LexisNexis.",
    stack: ["C#", ".NET", "Angular", "TypeScript", "Microservices", "Azure DevOps"],
    tech: ["csharp", "dotnet", "angular", "typescript", "microservices", "azure-devops"],
    link: { href: "https://www.lexisnexis.fr", label: "lexisnexis.fr" },
    note: "Client details are confidential.",
  },
];
