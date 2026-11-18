"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";

const navItems = [
  { segment: "projects", label: "Projects" },
  { segment: "blog", label: "Writing" },
  { segment: "archive", label: "Archive" },
  { segment: "about", label: "About" },
];

/** Marks the current page, or the current section on pages below it. */
export function NavLinks({ segments = [] }: { segments?: string[] }) {
  return navItems.map((item) => (
    <Link
      key={item.segment}
      href={`/${item.segment}`}
      aria-current={
        segments[0] === item.segment
          ? segments.length > 1
            ? "true"
            : "page"
          : undefined
      }
      className="hover:text-primary"
    >
      {item.label}
    </Link>
  ));
}

export function ActiveNavLinks() {
  return <NavLinks segments={useSelectedLayoutSegments()} />;
}
