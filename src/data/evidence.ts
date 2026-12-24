/**
 * Where each technology shows up. Built from the `tech` ids on projects,
 * roles and credentials, so the skills filter can never claim more than
 * the data on the page says.
 */

import { credentials } from "@/data/credentials";
import { journey } from "@/data/journey";
import { caseStudies } from "@/data/work";

export type EvidenceKind = "project" | "role" | "credential";

export interface Evidence {
  kind: EvidenceKind;
  id: string;
  label: string;
}

const all: Evidence[] = [
  ...caseStudies.map((c): Evidence & { tech: readonly string[] } => ({
    kind: "project",
    id: c.id,
    label: c.name,
    tech: c.tech,
  })),
  ...journey.map((j): Evidence & { tech: readonly string[] } => ({
    kind: "role",
    id: j.id,
    label: `${j.role}, ${j.org}`,
    tech: j.tech,
  })),
  ...credentials.map((c): Evidence & { tech: readonly string[] } => ({
    kind: "credential",
    id: c.id,
    label: c.title,
    tech: c.tech,
  })),
];

const byTech = new Map<string, Evidence[]>();
for (const item of all as Array<Evidence & { tech: readonly string[] }>) {
  for (const id of item.tech) {
    const list = byTech.get(id) ?? [];
    list.push({ kind: item.kind, id: item.id, label: item.label });
    byTech.set(id, list);
  }
}

export function evidenceFor(techId: string): readonly Evidence[] {
  return byTech.get(techId) ?? [];
}

export function evidenceCount(techId: string): number {
  return evidenceFor(techId).length;
}

const noun: Record<EvidenceKind, [string, string]> = {
  project: ["project", "projects"],
  role: ["role", "roles"],
  credential: ["credential", "credentials"],
};

/** "2 projects · 1 role", or an empty string when nothing is tagged. */
export function evidenceSummary(techId: string): string {
  const counts: Record<EvidenceKind, number> = { project: 0, role: 0, credential: 0 };
  for (const e of evidenceFor(techId)) counts[e.kind] += 1;
  return (Object.keys(counts) as EvidenceKind[])
    .filter((k) => counts[k] > 0)
    .map((k) => `${counts[k]} ${noun[k][counts[k] === 1 ? 0 : 1]}`)
    .join("  ·  ");
}

export function matchesTech(tech: readonly string[], selected: string | null): boolean {
  return selected === null || tech.includes(selected);
}
