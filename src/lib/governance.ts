import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { relative, resolve } from "node:path";
import type { CollectionEntry } from "astro:content";

export const GOVERNANCE_REPO = "OpenGamingCollective/organization-governance";

export const governanceDir = resolve(process.env.GOVERNANCE_DIR ?? "../organization-governance");

export type Doc = CollectionEntry<"governance">;

export const GOVERNANCE_PATTERN = ["**/*.md", "!README.md"];

export const listGovernanceSources = () =>
  readdirSync(governanceDir, { recursive: true, encoding: "utf8" })
    .filter((path) => path.endsWith(".md") && path !== "README.md" && !path.startsWith(".git"))
    .map((path) => path.split("\\").join("/"));

// kernel/README.md -> "kernel", kernel/kernel_patching.md -> "kernel/kernel-patching"
export const routeForSource = (source: string) =>
  source === "governance.md"
    ? ""
    : source.replace(/(^|\/)README\.md$/, "$1").replace(/\.md$/, "").replace(/\/$/, "").replace(/_/g, "-");

export const hrefForSource = (source: string) => {
  const route = routeForSource(source);
  return `/governance/${route ? `${route}/` : ""}`;
};

export const sourceOf = (doc: Doc) => relative(governanceDir, resolve(doc.filePath ?? ""));

export const routeOf = (doc: Doc) => routeForSource(sourceOf(doc));

export const hrefOf = (doc: Doc) => hrefForSource(sourceOf(doc));

// governance.md's own heading is the org name, so label it by purpose.
export const titleOf = (doc: Doc) =>
  sourceOf(doc) === "governance.md"
    ? "Governance"
    : (doc.body?.match(/^#\s+(.+)$/m)?.[1].trim() ?? sourceOf(doc));

export const sourceUrlOf = (doc: Doc) => `https://github.com/${GOVERNANCE_REPO}/blob/main/${sourceOf(doc)}`;

export const lastUpdatedOf = (doc: Doc) => {
  try {
    const date = execFileSync("git", ["-C", governanceDir, "log", "-1", "--format=%cI", "--", sourceOf(doc)], {
      encoding: "utf8",
    }).trim();
    return date ? new Date(date) : undefined;
  } catch {
    return undefined;
  }
};

export const sectionOf = (doc: Doc) => sourceOf(doc).split("/").slice(0, -1).join("/");

export const sortDocs = (docs: Doc[]) =>
  [...docs].sort((a, b) => {
    const [sa, sb] = [sectionOf(a), sectionOf(b)];
    if (sa !== sb) return sa === "" ? -1 : sb === "" ? 1 : sa.localeCompare(sb);
    return routeOf(a).length - routeOf(b).length || routeOf(a).localeCompare(routeOf(b));
  });
