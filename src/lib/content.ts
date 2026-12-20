import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";
import type { StaticImageData } from "next/image";
import type { ComponentType } from "react";

type Entry = {
  slug: string;
  title: string;
  description: string;
  publishDate: string;
  tags: string[];
};

export type Post = Entry & {
  cover?: StaticImageData;
  readingTime: string;
  projects?: string[];
};

export const projectGroups = [
  "Actively Maintained",
  "Research & Competitions",
  "In Development",
  "Community",
  "Past Work",
] as const;

export type Project = Entry & {
  group: (typeof projectGroups)[number];
  status:
    | "Released"
    | "In development"
    | "Archived"
    | "Delisted"
    | "Challenge entry"
    | "Research"
    | "Competition"
    | "Co-founder";
  detail: string;
  links?: {
    label: string;
    href: string;
    shortLabel?: string;
    detailOnly?: boolean;
  }[];
  screenshots?: { src: StaticImageData; alt: string }[];
};

type Collection = "blog" | "projects";

const contentDir = path.join(process.cwd(), "src/content");

function getSlugs(collection: Collection) {
  return readdirSync(path.join(contentDir, collection), {
    withFileTypes: true,
  })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

async function load(collection: Collection, slug: string) {
  const mdx: { default: ComponentType; metadata: Omit<Entry, "slug"> } =
    await import(`@/content/${collection}/${slug}/index.mdx`);
  return mdx;
}

function readingTime(collection: Collection, slug: string) {
  const source = readFileSync(
    path.join(contentDir, collection, slug, "index.mdx"),
    "utf8",
  );
  const body = source.slice(source.indexOf("};") + 2).replace(/<[^>]*>/g, " ");
  const words = body.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function byDate(a: Entry, b: Entry) {
  return b.publishDate.localeCompare(a.publishDate);
}

async function readPosts(): Promise<Post[]> {
  "use cache";
  // Content only changes with a new deployment.
  cacheLife("max");
  const posts = await Promise.all(
    getSlugs("blog").map(async (slug) => ({
      slug,
      ...((await load("blog", slug)).metadata as Omit<
        Post,
        "slug" | "readingTime"
      >),
      readingTime: readingTime("blog", slug),
    })),
  );
  return posts.sort(byDate);
}

export const previewPosts =
  process.env.NODE_ENV === "development" && process.env.PREVIEW_POSTS === "1";

// Publication dates are calendar days in Beijing, regardless of the server's zone.
export function publicationTime(date: string) {
  return Date.parse(`${date}T00:00:00+08:00`);
}

export async function getPosts() {
  "use cache";
  const posts = await readPosts();
  const now = Date.now();
  const visible = previewPosts
    ? posts
    : posts.filter((post) => publicationTime(post.publishDate) <= now);
  // Recheck on a short interval only while there are scheduled posts.
  if (visible.length === posts.length) cacheLife("max");
  else cacheLife("minutes");
  return visible;
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  // Content only changes with a new deployment.
  cacheLife("max");
  const projects = await Promise.all(
    getSlugs("projects").map(async (slug) => ({
      slug,
      ...((await load("projects", slug)).metadata as Omit<Project, "slug">),
    })),
  );
  return projects.sort(byDate);
}

export async function getPost(slug: string) {
  const post = (await getPosts()).find((entry) => entry.slug === slug);
  return post ? { ...post, Content: (await load("blog", slug)).default } : null;
}

export async function getProject(slug: string) {
  const project = (await getProjects()).find((entry) => entry.slug === slug);
  return project
    ? { ...project, Content: (await load("projects", slug)).default }
    : null;
}
