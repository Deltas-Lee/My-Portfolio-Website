import { EducationList } from "@/components/education/EducationList";
import { Accent, Section } from "@/components/ui/Section";

export function Education() {
  return (
    <Section
      id="education"
      number="04"
      label="Education"
      title={
        <>
          Degree &amp; <Accent>certificates</Accent>.
        </>
      }
    >
      <EducationList />
    </Section>
  );
}
