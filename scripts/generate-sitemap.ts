import { writeFileSync } from "fs";
import { resolve } from "path";
import { courses, subjects } from "../src/data/courses";
import { practiceTests } from "../src/data/practiceTests";

const BASE_URL = "https://sundevilstudy.lovable.app";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const studyModes = ["cram", "deep-dive", "notes", "audio-notes", "flashcards", "practice"];

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/study-hub", changefreq: "weekly", priority: "0.9" },
  ...subjects.map((s) => ({
    path: `/subject/${s.id}`,
    changefreq: "weekly" as const,
    priority: "0.8",
  })),
  ...courses.map((c) => ({
    path: `/course/${c.id}`,
    changefreq: "weekly" as const,
    priority: "0.8",
  })),
  ...subjects.flatMap((s) =>
    studyModes.map((m) => ({
      path: `/study/${s.id}/${m}`,
      changefreq: "monthly" as const,
      priority: "0.6",
    }))
  ),
  ...Array.from(new Set(practiceTests.map((t) => t.courseId))).map((courseId) => ({
    path: `/practice-tests/${courseId}`,
    changefreq: "monthly" as const,
    priority: "0.7",
  })),
  ...practiceTests.map((t) => ({
    path: `/practice-tests/${t.courseId}/${t.id}`,
    changefreq: "monthly" as const,
    priority: "0.6",
  })),
];

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n")
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
console.log(`sitemap.xml written (${entries.length} entries)`);