import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import { tagSlug } from "@/lib/tags";

const statusStyles: Record<Project["status"], string> = {
  Released: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
  "In development": "bg-amber-500/10 text-amber-800 dark:text-amber-200",
  Archived: "bg-soft text-muted",
  Delisted: "bg-rose-500/10 text-rose-800 dark:text-rose-300",
  "Challenge entry": "bg-indigo-500/10 text-link",
  Research: "bg-indigo-500/10 text-link",
  Competition: "bg-indigo-500/10 text-link",
  "Co-founder": "bg-indigo-500/10 text-link",
};

export function ProjectBadges({
  project,
  className = "justify-between",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-2 text-xs ${className}`}>
      <span
        className={`rounded-full px-2.5 py-1 font-medium ${statusStyles[project.status]}`}
      >
        {project.status}
      </span>
      <span className="text-muted">{project.detail}</span>
    </div>
  );
}

export function ProjectLinks({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  if (!project.links?.length) return null;
  return (
    <div
      className={
        compact
          ? "relative mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-sm font-medium text-link"
          : "mt-6 flex flex-wrap justify-center gap-3 text-sm font-semibold"
      }
    >
      {project.links
        .filter((link) => !compact || !link.detailOnly)
        .map(({ label, href, shortLabel }, i) => (
          <a
            key={href}
            href={href}
            className={
              compact
                ? "py-1 underline-offset-4 hover:underline"
                : `rounded-lg px-4 py-2.5 ${i === 0 ? "bg-foreground text-background" : "border border-border bg-soft"}`
            }
          >
            {compact ? (shortLabel ?? label) : label}{" "}
            <span aria-hidden="true">↗</span>
          </a>
        ))}
    </div>
  );
}

function Artwork({
  screenshots,
}: {
  screenshots: NonNullable<Project["screenshots"]>;
}) {
  if (screenshots.length === 1) {
    return (
      <div className="grid aspect-[1.8] place-items-center overflow-hidden bg-linear-to-br from-indigo-100 via-violet-100 to-purple-200 dark:from-indigo-950 dark:via-violet-950 dark:to-purple-900">
        <Image
          src={screenshots[0].src}
          alt={screenshots[0].alt}
          sizes="(min-width: 768px) 414px, 92vw"
          className="w-[94%]"
        />
      </div>
    );
  }
  return (
    <div className="flex aspect-[1.8] items-center justify-center gap-[3%] overflow-hidden bg-linear-to-br from-orange-50 via-orange-100 to-rose-200 dark:from-stone-800 dark:via-orange-950 dark:to-rose-950">
      {screenshots.map(({ src, alt }) => (
        <Image
          key={src.src}
          src={src}
          alt={alt}
          sizes="(min-width: 768px) 94px, 21vw"
          className="w-[21%] rounded-[8%/4%] shadow-lg first:translate-y-[7%] first:-rotate-6 last:translate-y-[7%] last:rotate-6"
        />
      ))}
    </div>
  );
}

export function ProjectGallery({ project }: { project: Project }) {
  if (!project.screenshots) return null;
  return (
    <div className="mb-8 flex items-start gap-3">
      {project.screenshots.map(({ src, alt }) => (
        <a key={src.src} href={src.src} className="min-w-0 flex-1">
          <Image
            src={src}
            alt={alt}
            sizes={
              project.screenshots?.length === 1
                ? "(min-width: 720px) 672px, 100vw"
                : "(min-width: 720px) 216px, 30vw"
            }
            className="w-full rounded-xl"
          />
        </a>
      ))}
    </div>
  );
}

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card backdrop-blur-lg transition duration-250 motion-safe:hover:-translate-y-1 hover:border-link/50 hover:shadow-lg">
      {project.screenshots && <Artwork screenshots={project.screenshots} />}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        {!featured && <ProjectBadges project={project} />}
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-xl font-bold tracking-tight">
            <Link
              href={`/projects/${project.slug}`}
              prefetch={true}
              className="after:absolute after:inset-0 hover:text-link"
            >
              {project.title}
            </Link>
          </h3>
          {featured && (
            <span className="text-xs text-muted">{project.detail}</span>
          )}
        </div>
        <p className="text-[0.9375rem]/relaxed text-muted">
          {project.description}
        </p>
        {project.screenshots ? (
          <ProjectLinks project={project} compact />
        ) : (
          <div className="relative mt-auto flex flex-wrap gap-2.5 pt-3">
            {project.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${tagSlug(tag)}`}
                prefetch={true}
                className="font-mono text-xs text-muted hover:text-link"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function SelectedWork({
  projects,
  featured = false,
}: {
  projects: Project[];
  featured?: boolean;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {["corta", "relive"].map((slug) => {
        const project = projects.find((entry) => entry.slug === slug);
        return (
          project && (
            <ProjectCard key={slug} project={project} featured={featured} />
          )
        );
      })}
    </div>
  );
}
