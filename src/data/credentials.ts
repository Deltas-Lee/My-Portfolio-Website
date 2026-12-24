/**
 * Education and certifications, newest first. Sources: the owner's CV and
 * LinkedIn. Entries with no known issuer or year simply omit them rather
 * than guessing.
 */

export interface Credential {
  id: string;
  kind: "Education" | "Certification" | "Training";
  title: string;
  issuer?: string;
  period?: string;
  status?: string;
  /** Ids from layers.ts that this credential backs up, used by the skills filter. */
  tech: readonly string[];
}

export const credentials: readonly Credential[] = [
  {
    id: "aws",
    kind: "Training",
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    status: "In progress",
    tech: ["aws"],
  },
  {
    id: "angular",
    kind: "Certification",
    title: "Angular (Intermediate)",
    issuer: "HackerRank",
    period: "2025",
    tech: ["angular"],
  },
  {
    id: "sql",
    kind: "Certification",
    title: "Intermediate SQL",
    issuer: "DataCamp",
    period: "2023",
    tech: [],
  },
  {
    id: "cap",
    kind: "Certification",
    title: "Certified Automation Professional (CAP)",
    tech: [],
  },
  {
    id: "az900",
    kind: "Certification",
    title: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    period: "2021",
    tech: ["azure"],
  },
  {
    id: "bsc",
    kind: "Education",
    title: "BSc Information Technology",
    issuer: "North-West University",
    period: "2018 – 2020",
    tech: [],
  },
];
