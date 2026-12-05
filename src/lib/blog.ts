import { execFileSync } from "node:child_process";
import { globSync } from "node:fs";
import { relative, resolve } from "node:path";
import type { CollectionEntry } from "astro:content";

export const BLOG_REPO = "OpenGamingCollective/blog";

export const blogDir = resolve(process.env.BLOG_DIR ?? "../blog");
export const postsDir = resolve(blogDir, "posts");
export const guidesDir = resolve(blogDir, "guides");

export type Post = CollectionEntry<"posts">;
export type GuidePage = CollectionEntry<"guides">;
export type Author = Post["data"]["authors"][number];

export const pageId = (source: string) =>
  source.replace(/\/index\.md$/, "").replace(/\.md$/, "").replace(/\/\d+-/, "/");

export const POSTS_PATTERN = "*/index.md";
export const GUIDES_PATTERN = "*/*.md";
export const GUIDE_INFO_PATTERN = "*/_guide.yml";

export const postHref = (id: string) => `/blog/${id}/`;
export const guidePageHref = (id: string) => `/guides/${id}/`;

export const listBlogRoutes = () => [
  "/blog/",
  ...globSync(POSTS_PATTERN, { cwd: postsDir }).map((source) => postHref(pageId(source))),
  "/guides/",
  ...globSync(GUIDES_PATTERN, { cwd: guidesDir }).map((source) => guidePageHref(pageId(source))),
];

export const guideOf = (page: GuidePage) => page.id.split("/")[0];

export const sortGuidePages = (pages: GuidePage[]) =>
  [...pages].sort((a, b) => (a.filePath ?? "").localeCompare(b.filePath ?? "", "en", { numeric: true }));

export const sortPosts = (posts: Post[]) =>
  [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const sourceOf = (entry: Post | GuidePage) => relative(blogDir, resolve(entry.filePath ?? ""));

export const editUrlOf = (post: Post) => `https://github.com/${BLOG_REPO}/edit/main/${sourceOf(post)}`;

const lastCommitDate = (path: string) => {
  try {
    const date = execFileSync("git", ["-C", blogDir, "log", "-1", "--format=%cI", "--", path], {
      encoding: "utf8",
    }).trim();
    return date ? new Date(date) : undefined;
  } catch {
    return undefined;
  }
};

export const lastUpdatedOf = (page: GuidePage) => lastCommitDate(sourceOf(page));

export const guideLastUpdatedOf = (guide: string) => lastCommitDate(`guides/${guide}`);
