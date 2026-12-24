/**
 * The skills index: five layers of the stack and the technologies in each.
 * Notes are short phrases on purpose. Ids are referenced by `tech` on
 * projects, roles and credentials, which is how the skills filter finds
 * where each technology has been used.
 */

export type LayerId = "frontend" | "backend" | "architecture" | "data" | "cloud";

export interface Technology {
  id: string;
  name: string;
  /** A short phrase on how it is used. */
  note: string;
}

export interface Layer {
  id: LayerId;
  name: string;
  technologies: readonly Technology[];
}

export const layers: readonly Layer[] = [
  {
    id: "frontend",
    name: "Frontend",
    technologies: [
      { id: "angular", name: "Angular", note: "Large, long-lived apps with RxJS, NgRx and Signals." },
      { id: "react", name: "React", note: "Small, typed components." },
      { id: "nextjs", name: "Next.js", note: "App Router and server rendering." },
      { id: "typescript", name: "TypeScript", note: "Strict typing across the interface." },
      { id: "flutter", name: "Flutter", note: "iOS and Android from one Dart codebase." },
    ],
  },
  {
    id: "backend",
    name: "Backend & Services",
    technologies: [
      { id: "csharp", name: "C#", note: "Typed, tested, SOLID." },
      { id: "dotnet", name: ".NET", note: "ASP.NET Core APIs and services." },
      { id: "nodejs", name: "Node.js", note: "Lightweight APIs and tooling." },
      { id: "rest-apis", name: "REST APIs", note: "Documented with OpenAPI, secured with JWT." },
      { id: "microservices", name: "Microservices", note: "Domain-focused, with clear contracts." },
    ],
  },
  {
    id: "architecture",
    name: "Architecture",
    technologies: [
      { id: "microfrontends", name: "Micro-frontends", note: "Independent modules, one product." },
      { id: "modular-architecture", name: "Modular architecture", note: "Clear boundaries as a codebase grows." },
      { id: "api-integration", name: "API integration", note: "Well-defined contracts and generated clients." },
      { id: "distributed-systems", name: "Distributed systems", note: "Latency, partial failure, consistency." },
    ],
  },
  {
    id: "data",
    name: "Data",
    technologies: [
      { id: "postgresql", name: "PostgreSQL", note: "Relational modelling and migrations." },
      { id: "supabase", name: "Supabase", note: "Managed Postgres with auth and storage." },
      { id: "prisma", name: "Prisma", note: "Type-safe data layer." },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & Delivery",
    technologies: [
      { id: "azure", name: "Microsoft Azure", note: "Hosting and services. AZ-900 certified." },
      { id: "aws", name: "AWS", note: "Hands-on, with Cloud Practitioner training in progress." },
      { id: "azure-devops", name: "Azure DevOps", note: "Boards, repos and pipelines." },
      { id: "git", name: "Git", note: "Branches, pull requests, code review." },
      { id: "cicd", name: "CI/CD", note: "Automated build, test and release." },
    ],
  },
];

export const technologyById: Readonly<Record<string, Technology & { layerId: LayerId }>> =
  Object.fromEntries(
    layers.flatMap((layer) =>
      layer.technologies.map((tech) => [tech.id, { ...tech, layerId: layer.id }] as const),
    ),
  );
