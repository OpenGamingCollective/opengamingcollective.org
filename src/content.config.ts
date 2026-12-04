import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { GOVERNANCE_PATTERN, governanceDir } from "./lib/governance";
import { GUIDE_INFO_PATTERN, GUIDES_PATTERN, POSTS_PATTERN, guidesDir, pageId, postsDir } from "./lib/blog";

const governance = defineCollection({
  loader: glob({
    base: governanceDir,
    pattern: GOVERNANCE_PATTERN,
  }),
});

const author = z.strictObject({ name: z.string(), github: z.string().optional() });

const posts = defineCollection({
  loader: glob({
    base: postsDir,
    pattern: POSTS_PATTERN,
    generateId: ({ entry }) => pageId(entry),
  }),
  schema: ({ image }) =>
    z
      .strictObject({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        authors: z.array(author).nonempty(),
        coauthors: z.array(author).default([]),
        tags: z.array(z.string()).nonempty(),
        featured: z.boolean().default(false),
        cover: image().optional(),
        coverAlt: z.string().optional(),
      })
      .refine((post) => !post.cover || post.coverAlt, { message: "coverAlt is required with cover" }),
});

const guides = defineCollection({
  loader: glob({
    base: guidesDir,
    pattern: GUIDES_PATTERN,
    generateId: ({ entry }) => pageId(entry),
  }),
  schema: z.strictObject({
    title: z.string(),
  }),
});

const guideInfo = defineCollection({
  loader: glob({
    base: guidesDir,
    pattern: GUIDE_INFO_PATTERN,
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: z.strictObject({
    name: z.string(),
    description: z.string(),
  }),
});

export const collections = {
  governance,
  posts,
  guides,
  guideInfo,
};
