import { ExperienceList } from "@/components/experience/ExperienceList";
import { Accent, Section } from "@/components/ui/Section";

export function Experience() {
  return (
    <Section
      id="experience"
      number="03"
      label="Experience"
      title={
        <>
          Where I&rsquo;ve <Accent>worked</Accent>.
        </>
      }
    >
      <ExperienceList />
    </Section>
  );
}
