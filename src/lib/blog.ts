import { relative, resolve } from "node:path";
import type { CollectionEntry } from "astro:content";

export const BLOG_REPO = "OpenGamingCollective/blog";

export const blogDir = resolve(process.env.BLOG_DIR ?? "../blog");
export const postsDir = resolve(blogDir, "posts");

export type Post = CollectionEntry<"posts">;

// hello-world/index.md -> "hello-world"
export const postId = (source: string) => source.replace(/\/index\.md$/, "");

export const POSTS_PATTERN = "*/index.md";

export const sortPosts = (posts: Post[]) =>
  [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const sourceOf = (entry: Post) => relative(blogDir, resolve(entry.filePath ?? ""));

export const editUrlOf = (post: Post) => `https://github.com/${BLOG_REPO}/edit/main/${sourceOf(post)}`;
