import Link from "next/link";
import type { ReactNode } from "react";

type Event = {
  id?: string;
  date: string;
  label: string;
  text: ReactNode;
  end?: string;
};

const years: { year: string; events: Event[] }[] = [
  {
    year: "2026",
    events: [
      {
        date: "2026-12-19",
        label: "Dec 19",
        text: (
          <>
            Shipped{" "}
            <a href="https://github.com/noah-qin/Corta/releases/tag/v1.9.2">
              Corta 1.9.2
            </a>{" "}
            with fixes for misaligned icons and gaps between colors in Starship
            prompts.
          </>
        ),
      },
      {
        date: "2026-12",
        label: "Dec",
        text: (
          <>
            <a href="https://apps.apple.com/us/app/relive-annals/id6834366690">
              Relive Annals
            </a>{" "}
            launched on the App Store. Version 1.1 improved how it handles
            return visits and trips across time zones.
          </>
        ),
      },
      {
        date: "2026-11-01",
        label: "Nov 1",
        text: (
          <>
            <a href="https://github.com/Homebrew/BrewUI/pull/293">
              Homebrew/BrewUI merged my changes
            </a>{" "}
            to third-party upgrades, window sizing, and issue reporting.
          </>
        ),
      },
      {
        date: "2026-10",
        label: "Oct",
        text: (
          <>
            The first person to report a bug in Corta’s public repository{" "}
            <a href="https://github.com/noah-qin/Corta/issues/165#issuecomment-5967735286">
              confirmed the fix
            </a>{" "}
            for a stray line after clearing the screen. They also suggested a{" "}
            <a href="https://github.com/noah-qin/Corta/issues/211">
              persistent input source indicator
            </a>
            .
          </>
        ),
      },
      {
        date: "2026-09-19",
        label: "Sep 19",
        text: (
          <>
            Watched several AI assistants divide up a task at the{" "}
            <Link href="/blog/grok-bot-meetup-beijing">
              Grok Bot Meetup in Beijing
            </Link>
            .
          </>
        ),
      },
      {
        date: "2026-09",
        label: "Sep",
        text: (
          <>
            Started <Link href="/projects/corta">Corta</Link> and shipped the
            first public release with a Swift terminal core, AppKit windows, and
            a Metal renderer.
          </>
        ),
      },
      {
        date: "2026-07",
        end: "2026-08",
        label: "Jul–Aug",
        text: (
          <>
            Started <Link href="/projects/avyli">Avyli</Link> to see how well
            one voice note could be split into events and reminders.
          </>
        ),
      },
      {
        date: "2026-07-04",
        label: "Jul 4",
        text: (
          <>
            Spent a day building alongside local developers at{" "}
            <Link href="/blog/cafe-cursor-beijing">Cafe Cursor Beijing</Link>.
          </>
        ),
      },
      {
        date: "2026-06-23",
        label: "Jun 23",
        text: (
          <>
            Went to{" "}
            <Link href="/blog/aws-summit-china-2026">AWS Summit China</Link> in
            Shanghai and wrote about how a customer service demo handled
            different kinds of data.
          </>
        ),
      },
      {
        date: "2026-06-16",
        label: "Jun 16",
        text: (
          <>
            Earned a solo bronze in the{" "}
            <Link href="/projects/kaggle-competitions">
              NVIDIA Nemotron Model Reasoning Challenge
            </Link>
            , placing 402nd out of 4,182 teams.
          </>
        ),
      },
      {
        date: "2026-06-04",
        label: "Jun 4",
        text: (
          <>
            Our <Link href="/projects/kaggle-competitions">BirdCLEF+ 2026</Link>{" "}
            team placed 151st out of 4,084 and won silver. I did additional
            training on the sound event detectors and tuned ensemble weights.
          </>
        ),
      },
      {
        date: "2026-05-20",
        label: "May 20",
        text: (
          <>
            Joined <Link href="/blog/why-i-co-founded-cobay">Cobay</Link> as a
            co-founder to organize meetups and work on the product.
          </>
        ),
      },
      {
        date: "2026-05",
        label: "May",
        text: "Heard back from EUSIPCO 2026. My paper wasn’t accepted.",
      },
      {
        date: "2026-03-28",
        label: "Mar 28",
        text: (
          <>
            <Link href="/projects/curve-studio">CurveStudio</Link> wasn’t
            selected for the Swift Student Challenge. I{" "}
            <Link href="/blog/ssc-reflection">wrote about what I’d change</Link>
            .
          </>
        ),
      },
      {
        id: "freelance",
        date: "2026-03",
        label: "Mar",
        text: (
          <>
            Started taking on{" "}
            <Link href="/blog/freelancing-reflection">
              paid software projects
            </Link>
            .
          </>
        ),
      },
      {
        date: "2026-03",
        label: "Mar",
        text: (
          <>
            Built <Link href="/projects/moleui">MoleUI</Link>, an unofficial
            SwiftUI interface for Mole, and contributed to{" "}
            <a href="https://github.com/tw93/Mole/pull/529">Mole itself</a>.
            MoleUI is now archived.
          </>
        ),
      },
      {
        date: "2026-02",
        end: "2026-05",
        label: "Feb–May",
        text: (
          <>
            Built <Link href="/projects/vex">Vex</Link>, a version manager in
            Rust. The last release was v1.7.0. The project is now archived.
          </>
        ),
      },
      {
        date: "2026-02",
        label: "Feb",
        text: (
          <>
            Submitted <Link href="/projects/iron-sets">IronSets</Link>, a
            workout log for iPhone and Apple Watch. I’ve since removed it from
            the App Store.
          </>
        ),
      },
      {
        date: "2026-02-03",
        label: "Feb 3",
        text: (
          <>
            Submitted my first paper to EUSIPCO 2026, on{" "}
            <Link href="/projects/rethinking-data-augmentation">
              data augmentation for small training sets
            </Link>
            .
          </>
        ),
      },
      {
        date: "2026-01",
        label: "Jan",
        text: (
          <>
            Advanced from Bronze to{" "}
            <Link href="/blog/usaco-achievement">USACO Platinum</Link> in a
            single contest window.
          </>
        ),
      },
    ],
  },
  {
    year: "2025",
    events: [
      {
        date: "2025-11",
        label: "Nov",
        text: (
          <>
            Released <Link href="/blog/building-nightguard">NightGuard</Link>,
            an iPhone app for bedtime routines. It passed 50 downloads in its
            first month. I’ve since taken it off the App Store.
          </>
        ),
      },
      {
        date: "2025-10-10",
        label: "Oct 10",
        text: (
          <>
            Attended the{" "}
            <Link href="/blog/vivo-dev-conf">vivo Developer Conference</Link>.
          </>
        ),
      },
      {
        date: "2025",
        label: "2025",
        text: "Started studying how data augmentation affects image classification with small samples.",
      },
    ],
  },
  {
    year: "Earlier",
    events: [
      {
        date: "2024",
        label: "2024",
        text: "Wrote a Python tool to collect and organize data for my family’s business.",
      },
      {
        date: "2023",
        label: "2023",
        text: "Presented an Arduino project at the Beijing Jinpeng Science and Technology Forum.",
      },
      {
        date: "2021",
        label: "2021",
        text: "Entered an Arduino robotics competition for middle school students in Beijing.",
      },
      { date: "2018", label: "2018", text: "Wrote my first line of Python." },
    ],
  },
];

export function Timeline() {
  return years.map(({ year, events }) => (
    <div key={year} className="mt-8">
      <h3 className="mb-4 text-xl font-bold">{year}</h3>
      <ol className="ml-1.5 space-y-5 border-l border-border">
        {events.map(({ id, date, label, text, end }) => (
          <li
            key={id ?? date + label}
            className="relative grid gap-1 pl-5 before:absolute before:top-2 before:-left-[4.5px] before:size-2 before:rounded-full before:bg-link sm:grid-cols-[5.5rem_1fr]"
          >
            <span className="font-mono text-sm leading-6 text-muted">
              <time dateTime={date}>{label.split("–")[0]}</time>
              {end && (
                <>
                  –<time dateTime={end}>{label.split("–")[1]}</time>
                </>
              )}
            </span>
            <div className="text-[0.9375rem]/relaxed">{text}</div>
          </li>
        ))}
      </ol>
    </div>
  ));
}
