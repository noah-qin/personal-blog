import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CommandMenuProvider } from "@/components/command-menu";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPosts, getProjects, previewPosts } from "@/lib/content";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/rss.xml", title: "Noah Qin - Writing" }],
    },
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const searchGroups = [
    { heading: "Projects", path: "/projects", entries: projects },
    { heading: "Writing", path: "/blog", entries: posts },
  ].map(({ heading, path, entries }) => ({
    heading,
    commands: entries.map(({ title, slug, tags }) => ({
      href: `${path}/${slug}`,
      label: title,
      keywords: [title, slug, ...tags].join(" ").toLowerCase(),
    })),
  }));
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} motion-safe:scroll-smooth`}
    >
      <head>
        <meta
          name="color-scheme"
          content="light dark"
          suppressHydrationWarning
        />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static theme script from the Next.js flash-prevention guide */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-background font-sans text-foreground">
        <CommandMenuProvider searchGroups={searchGroups}>
          <SiteHeader />
          {previewPosts && (
            <p className="mx-auto max-w-4xl px-6 text-center text-sm text-link">
              Local preview · Scheduled posts included · Beijing dates
            </p>
          )}
          <main className="mx-auto min-h-[calc(100vh-180px)] max-w-4xl px-6 py-12">
            {children}
          </main>
          <SiteFooter />
        </CommandMenuProvider>
      </body>
    </html>
  );
}
