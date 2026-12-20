import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { sharedMetadata } from "@/app/shared-metadata";
import avatar from "@/assets/avatar.png";
import { Contributions } from "@/components/contributions";
import { PostRow } from "@/components/post-row";
import { SelectedWork } from "@/components/project-card";
import { getPosts, getProjects } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = sharedMetadata({ path: "/" });

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  sameAs: [site.github],
  jobTitle: "Student & Developer",
};

export default async function Page() {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD as recommended by the Next.js guide, with < escaped
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="grid items-center gap-5 pb-12 md:grid-cols-[1fr_32%] md:gap-10 md:pb-14">
        <div className="order-2 md:order-1">
          <h1 className="mb-4 text-[clamp(2rem,10vw,3rem)]/[1.05] font-bold tracking-[-0.04em] md:text-[3.5rem]">
            Hi, I&apos;m{" "}
            <span className="bg-linear-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Noah Qin
            </span>
            .
          </h1>
          <p className="max-w-lg text-lg/[1.65] text-pretty text-muted md:text-xl/[1.65]">
            I build native macOS and iOS apps in Swift. I also co‑founded{" "}
            <Link href="/projects/cobay" className="text-link hover:underline">
              Cobay
            </Link>
            , a community for AI developers and founders.
          </p>
        </div>
        <div className="group/hero relative order-1 mx-auto grid aspect-square w-full max-w-40 place-items-center md:order-2 md:max-w-none">
          <div className="absolute inset-[8%] rounded-full group-has-checked/hero:[animation-play-state:paused] motion-safe:animate-glow bg-linear-45 from-primary to-purple-500 opacity-25 blur-[60px]" />
          <Image
            src={avatar}
            alt="Hand-drawn portrait of Noah Qin"
            sizes="(min-width: 768px) 190px, 104px"
            loading="eager"
            fetchPriority="high"
            className="relative w-[65%] drop-shadow-2xl group-has-checked/hero:[animation-play-state:paused] motion-safe:animate-float"
          />
          {/* Looping motion needs a way to stop it (WCAG 2.2.2); there is none to stop under reduced motion. */}
          <label className="absolute right-[8%] bottom-[8%] grid size-8 cursor-pointer place-items-center rounded-full border border-border bg-card text-sm text-muted has-focus-visible:outline-2 has-focus-visible:outline-primary motion-reduce:hidden">
            <input type="checkbox" className="peer sr-only" />
            <span aria-hidden="true" className="peer-checked:hidden">
              ⏸
            </span>
            <span aria-hidden="true" className="hidden peer-checked:inline">
              ▶
            </span>
            <span className="sr-only">Pause animation</span>
          </label>
        </div>
      </section>

      <section className="mb-16">
        <div className="mb-6 flex items-baseline justify-between gap-3">
          <h2 className="text-2xl font-bold tracking-tight">Selected Work</h2>
          <Link href="/projects" className="text-sm text-link hover:underline">
            All projects →
          </Link>
        </div>
        <SelectedWork projects={projects} featured />
      </section>

      <Contributions />

      <section className="mt-16 mb-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Recent Writing</h2>
          <Link href="/blog" className="text-sm text-link">
            All posts →
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          {posts.slice(0, 3).map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}
