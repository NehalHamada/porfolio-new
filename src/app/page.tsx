import { ProfileHero } from "@/components/profile-hero";
import {
  ContactCards,
  ContactCta,
  ExperienceSection,
  MoreInfoSection,
  ProjectsSection,
  SkillsSection,
} from "@/components/profile-sections";
import {
  activities,
  contact,
  experience,
  navItems,
  projects,
  skillGroups,
  softSkills,
} from "@/data/profile";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f4ee] text-[#22302f]">
      <ProfileHero navItems={navItems} />
      <ContactCards contact={contact} />
      <ExperienceSection experience={experience} />
      <ProjectsSection projects={projects} />
      <SkillsSection skillGroups={skillGroups} />
      <MoreInfoSection activities={activities} softSkills={softSkills} />
      <ContactCta />
    </main>
  );
}
