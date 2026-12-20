import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { sharedMetadata } from "@/app/shared-metadata";
import {
  ProjectBadges,
  ProjectGallery,
  ProjectLinks,
} from "@/components/project-card";
import { getPosts, getProject, getProjects } from "@/lib/content";
import { tagSlug } from "@/lib/tags";

export async function generateStaticParams() {
  return (await getProjects()).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  return project
    ? {
        title: project.title,
        description: project.description,
        ...sharedMetadata({
          path: `/projects/${slug}`,
          image: project.screenshots?.[0].src.src,
        }),
      }
    : {};
}

async function ProjectDetails({
  params,
}: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const { Content } = project;
  const related = (await getPosts()).filter((post) =>
    post.projects?.includes(slug),
  );

  return (
    <article className="mx-auto max-w-2xl">
      <header className="mb-10 text-center">
        <ProjectBadges project={project} className="justify-center" />
        <h1 className="my-4 text-[2.625rem]/tight font-bold">
          {project.title}
        </h1>
        <p className="text-lg/relaxed text-muted">{project.description}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          {project.tags.map((tag) => (
            <Link
              key={tag}
              href={`/tags/${tagSlug(tag)}`}
              prefetch={true}
              className="font-mono text-xs text-muted hover:text-primary"
            >
              #{tag}
            </Link>
          ))}
        </div>
        <ProjectLinks project={project} />
      </header>
      <ProjectGallery project={project} />
      <div className="leading-[1.8] text-foreground/90">
        <Content />
      </div>
      {related.length > 0 && (
        <aside className="mt-12 space-y-3 border-t border-border pt-6">
          <h2 className="text-lg font-bold">Related writing</h2>
          {related.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block text-link hover:underline"
            >
              {post.title} →
            </Link>
          ))}
        </aside>
      )}
    </article>
  );
}

// Read params inside Suspense so the route keeps a URL-independent App Shell.
export default function Page({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense>
      <ProjectDetails params={params} />
    </Suspense>
  );
}
