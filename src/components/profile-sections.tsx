import type {
  activities,
  contact,
  experience,
  projects,
  skillGroups,
  softSkills,
} from "@/data/profile";
import { AnimatedSection } from "./animated-section";

type Contact = (typeof contact)[number];
type ExperienceItem = (typeof experience)[number];
type Project = (typeof projects)[number];
type SkillGroup = (typeof skillGroups)[number];

type ContactCardsProps = {
  contact: Contact[];
};

type ExperienceSectionProps = {
  experience: ExperienceItem[];
};

type ProjectsSectionProps = {
  projects: Project[];
};

type SkillsSectionProps = {
  skillGroups: SkillGroup[];
};

type MoreInfoSectionProps = {
  activities: typeof activities;
  softSkills: typeof softSkills;
};

export function ContactCards({ contact }: ContactCardsProps) {
  return (
    <AnimatedSection
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-6"
      innerClassName="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        {contact.map((item) => {
          const content = (
            <>
              <p className="text-xs font-semibold uppercase tracking-[0.20em] text-teal-700">
                {item.label}
              </p>
              <p className="mt-2 break-words text-sm font-semibold text-stone-900">
                {item.value}
              </p>
            </>
          );

          return item.href ? (
            <a
              className="min-w-0 rounded-lg border border-stone-200 bg-white/80 p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-900/10"
              href={item.href}
              key={item.label}>
              {content}
            </a>
          ) : (
            <div
              className="min-w-0 rounded-lg border border-stone-200 bg-white/80 p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-900/10"
              key={item.label}>
              {content}
            </div>
          );
        })}
    </AnimatedSection>
  );
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <AnimatedSection
      className="bg-white py-16"
      id="experience"
      innerClassName="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            Experience
          </p>
          <h2 className="mt-4 text-2xl font-semibold leading-tight text-stone-950 sm:text-4xl">
            Hands-on frontend training and real product work.
          </h2>
        </div>
        <div className="grid gap-5">
          {experience.map((item) => (
            <article
              className="rounded-lg border border-teal-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10"
              key={`${item.company}-${item.date}`}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-stone-950 sm:text-xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 font-medium text-teal-800">
                    {item.company}
                  </p>
                </div>
                <p className="rounded-md bg-[#edf6f1] px-3 py-1 text-sm font-semibold text-[#00776e]">
                  {item.date}
                </p>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-stone-600">
                {item.points.map((point) => (
                  <li className="flex gap-3" key={point}>
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
    </AnimatedSection>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <AnimatedSection
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10"
      id="projects">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
          Projects
        </p>
        <h2 className="mt-4 text-2xl font-semibold leading-tight text-stone-950 sm:text-4xl">
          Web apps, dashboards, and systems with practical user value.
        </h2>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            className="rounded-lg border border-stone-200 bg-white/85 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-xl hover:shadow-rose-900/10"
            key={project.name}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-stone-950 sm:text-2xl">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-teal-800">
                  {project.meta}
                </p>
              </div>
              <p className="rounded-md bg-[#edf6f1] px-3 py-1 text-sm font-semibold text-[#00776e]">
                {project.date}
              </p>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-stone-600">
              {project.points.map((point) => (
                <li className="flex gap-3" key={point}>
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}

export function SkillsSection({ skillGroups }: SkillsSectionProps) {
  return (
    <AnimatedSection
      className="bg-white py-16"
      id="skills"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
              Technical Skills
            </p>
            <h2 className="mt-4 text-2xl font-semibold leading-tight text-stone-950 sm:text-4xl">
              Modern frontend stack with strong fundamentals.
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <article
                className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-teal-900/10"
                key={group.title}>
                <h3 className="font-semibold text-stone-950">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      className="rounded-md bg-[#edf6f1] px-3 py-1.5 text-sm font-medium text-[#00776e] transition duration-300 hover:-translate-y-0.5 hover:bg-[#00776e] hover:text-white"
                      key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
    </AnimatedSection>
  );
}

export function MoreInfoSection({
  activities,
  softSkills,
}: MoreInfoSectionProps) {
  return (
    <AnimatedSection
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10"
      innerClassName="grid gap-5 lg:grid-cols-3">
        <article className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            Education
          </p>
          <h3 className="mt-4 text-xl font-semibold text-stone-950">
            Faculty of Engineering - Misr Higher Institute for Engineering and
            Technology
          </h3>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            Computer and Control Engineering, 2019 - 2024.
          </p>
        </article>
        <article className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            Activities
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-stone-600">
            {activities.map((activity) => (
              <li className="flex gap-3" key={activity}>
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose-600" />
                <span>{activity}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            More
          </p>
          <p className="mt-4 text-sm leading-6 text-stone-600">
            Course: React.js and Next.js Jonas.
          </p>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            Languages: Arabic native, English intermediate.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span
                className="rounded-md bg-[#edf6f1] px-3 py-1.5 text-sm font-medium text-[#00776e] transition duration-300 hover:bg-[#00776e] hover:text-white"
                key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </article>
    </AnimatedSection>
  );
}

export function ContactCta() {
  return (
    <AnimatedSection
      className="border-t border-stone-200 bg-white px-5 py-16 text-stone-950 sm:px-8 lg:px-10"
      id="contact"
      innerClassName="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            Contact
          </p>
          <h2 className="mt-4 max-w-2xl text-2xl font-semibold leading-tight sm:text-4xl">
            Let&apos;s build clean, responsive frontend experiences.
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-stone-600">
            I am currently a Frontend Developer at Fixed Egypt (FEDIS), building
            polished React and Next.js interfaces. I am always happy to connect,
            share ideas, and talk about frontend development.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <a
            className="inline-flex h-12 items-center justify-center rounded-md bg-teal-700 px-6 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-teal-800"
            href="mailto:nehalhamada2001@gmail.com">
            Send Email
          </a>
          <a
            className="inline-flex h-12 items-center justify-center rounded-md border border-stone-300 px-6 text-sm font-semibold text-stone-900 transition duration-300 hover:-translate-y-1 hover:border-rose-300 hover:text-rose-700"
            href="/nehal-hamada-frontend-developer.pdf"
            target="_blank"
            rel="noopener noreferrer">
            Open CV
          </a>
        </div>
    </AnimatedSection>
  );
}
