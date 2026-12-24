import { SkillIndex } from "@/components/stack/SkillIndex";
import { Accent, Section } from "@/components/ui/Section";

export function Stack() {
  return (
    <Section
      id="stack"
      number="01"
      label="Stack"
      title={
        <>
          Interface to <Accent>infrastructure</Accent>.
        </>
      }
    >
      <SkillIndex />
    </Section>
  );
}
