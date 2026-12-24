/**
 * Work experience, most recent first. Education lives in credentials.ts.
 *
 * NOTE ON DATES: the LexisNexis start below follows the owner's CV and
 * LinkedIn (March 2022). The original brief said "August 2024". If that is
 * the intended date, change `period` on the first entry; nothing else depends on it.
 */

export interface JourneyEntry {
  id: string;
  period: string;
  role: string;
  org: string;
  place?: string;
  points: readonly string[];
  /** Technologies as displayed. */
  stack: readonly string[];
  /** Ids from layers.ts, used by the skills filter. */
  tech: readonly string[];
  current?: boolean;
}

export const journey: readonly JourneyEntry[] = [
  {
    id: "lexisnexis",
    period: "Mar 2022 – Present",
    role: "Software Engineer",
    org: "LexisNexis",
    place: "Lexis+ France",
    points: [
      "Implemented microservice and micro-frontend architecture.",
      "Full-stack work: C#, .NET, Angular and Azure DevOps.",
      "Mentored teammates through code review.",
    ],
    stack: ["C#", ".NET", "Angular", "Microservices", "Micro-frontends", "Azure DevOps"],
    tech: ["csharp", "dotnet", "angular", "microservices", "microfrontends", "azure-devops"],
    current: true,
  },
  {
    id: "mzansi-webapps",
    period: "Ongoing",
    role: "Freelance Software Engineer",
    org: "Mzansi WebApps",
    place: "South Africa",
    points: [
      "Led Flutter apps for iOS and Android, from design to store release.",
      "Built web apps with Next.js and TypeScript.",
    ],
    stack: ["Flutter", "Dart", "Next.js", "TypeScript"],
    tech: ["flutter", "nextjs", "typescript"],
    current: true,
  },
  {
    id: "aolc",
    period: "Jan 2021 – Feb 2022",
    role: "Software Developer",
    org: "AOLC",
    place: "Boksburg, Gauteng",
    points: [
      "Built a web ticketing and support system, from analysis to release.",
      "Designed REST APIs in .NET Core; front ends in Blazor and ASP.NET Core MVC.",
    ],
    stack: ["C#", ".NET Core", "Blazor", "ASP.NET MVC", "REST APIs"],
    tech: ["csharp", "dotnet", "rest-apis"],
  },
];
