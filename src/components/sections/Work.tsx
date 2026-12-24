import { ProjectList } from "@/components/work/ProjectList";
import { Accent, Section } from "@/components/ui/Section";

export function Work() {
  return (
    <Section
      id="work"
      number="02"
      label="Projects"
      title={
        <>
          Selected <Accent>work</Accent>.
        </>
      }
    >
      <ProjectList />
    </Section>
  );
}
