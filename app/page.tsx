import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { SkillsSection } from "@/components/home/SkillsSection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ExperienceTimeline />
      <ProjectsSection />
      <SkillsSection />
    </>
  );
}
