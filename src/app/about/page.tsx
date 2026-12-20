import type { Metadata } from "next";
import Link from "next/link";
import { sharedMetadata } from "@/app/shared-metadata";
import { site } from "@/lib/site";
import { Timeline } from "./timeline";

export const metadata: Metadata = {
  title: "About",
  description:
    "I’m Noah Qin, a high school student in Beijing applying to US colleges. I build Mac and iPhone apps in Swift and help organize Cobay meetups.",
  ...sharedMetadata({ path: "/about" }),
};

const stack = [
  {
    label: "Mac and iPhone",
    items: "Swift, AppKit, SwiftUI, Core Text, Metal",
  },
  { label: "Developer tools and web", items: "Rust, TypeScript, Next.js" },
  { label: "Research and data", items: "Python, PyTorch, SQL" },
  { label: "Other tools I’ve used", items: "Java, Spring Boot, Docker" },
];

export default function Page() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-14 [&_a]:text-link [&_a]:underline-offset-4 [&_a:hover]:underline">
      <section>
        <h1 className="mb-6 text-4xl font-bold tracking-tight">About Me</h1>
        <div className="space-y-5 leading-[1.8]">
          <p className="text-xl/relaxed">
            I’m Noah Qin, a high school student in Beijing. I’m currently
            applying to undergraduate programs in the US.
          </p>
          <p>
            I started learning Python in 2018. After that I spent a few years
            tinkering with Arduino boards, entered a robotics competition, and
            wrote a tool to organize data for my family’s business.
          </p>
          <p>
            These days I mostly write Swift. In 2025,{" "}
            <Link href="/projects/nightguard">NightGuard</Link> became my first
            iPhone app on the App Store. In September 2026, I started building{" "}
            <Link href="/projects/corta">Corta</Link>, a native Mac terminal. I
            wrote the whole path from parsing a program’s output to drawing the
            text with Metal in Swift. My{" "}
            <a href="https://github.com/noah-qin/Corta/blob/main/docs/DECISIONS.md">
              design notes
            </a>{" "}
            include a few ideas I tried and later deleted.
          </p>
          <p>
            In December I released{" "}
            <Link href="/projects/relive">Relive Annals</Link>, which turns an
            iPhone photo library into a journal. I test it with my own photos.
            Lately I’ve been working on how it figures out when a trip started
            and ended.
          </p>
          <p>
            I also compete in programming and machine learning. In 2026 I
            reached USACO Platinum and earned{" "}
            <Link href="/projects/kaggle-competitions">
              a team silver and a solo bronze on Kaggle
            </Link>
            . My first paper, on image classification with small training sets,
            was rejected by EUSIPCO. The{" "}
            <a href="https://github.com/noah-qin/Rethinking-Augmentation">
              experiments and code
            </a>{" "}
            are on GitHub.
          </p>
          <p>
            I’m a co-founder of <Link href="/projects/cobay">Cobay</Link>. I
            help run in-person meetups for AI founders and developers and build
            the website and tools our community uses.
          </p>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Tech Stack</h2>
        <dl className="divide-y divide-border border-y border-border">
          {stack.map(({ label, items }) => (
            <div
              key={label}
              className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr]"
            >
              <dt className="font-semibold">{label}</dt>
              <dd className="text-muted">{items}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2 className="text-2xl font-bold">Timeline</h2>
        <Timeline />
      </section>
      <section className="border-t border-border pt-8">
        <h2 className="mb-4 text-2xl font-bold">Get in touch</h2>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={site.github}>GitHub ↗</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </section>
    </div>
  );
}
