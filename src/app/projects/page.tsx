import type { Metadata } from "next";
import { sharedMetadata } from "@/app/shared-metadata";
import { Contributions } from "@/components/contributions";
import { ProjectCard } from "@/components/project-card";
import { getProjects, projectGroups } from "@/lib/content";

const description =
  "Apps, developer tools, research, and community projects I’ve worked on.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  ...sharedMetadata({ path: "/projects" }),
};

export default async function Page() {
  const projects = await getProjects();
  return (
    <>
      <header className="mb-12 max-w-2xl">
        <h1 className="mb-4 text-4xl font-bold">Projects</h1>
        <p className="leading-relaxed text-muted">{description}</p>
      </header>
      <div className="space-y-16">
        {projectGroups.map((group) => {
          const entries = projects.filter((project) => project.group === group);
          if (group === "Actively Maintained")
            entries.sort((a, b) => a.title.localeCompare(b.title));
          return (
            <div key={group} className="space-y-16">
              <section>
                <h2 className="mb-6 text-2xl font-bold tracking-tight">
                  {group}
                </h2>
                <div
                  className={
                    entries.length === 1 ? "" : "grid gap-6 md:grid-cols-2"
                  }
                >
                  {entries.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              </section>
              {group === "Actively Maintained" && <Contributions expanded />}
            </div>
          );
        })}
      </div>
    </>
  );
}
