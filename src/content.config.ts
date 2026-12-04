import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { GOVERNANCE_PATTERN, governanceDir } from "./lib/governance";
import { POSTS_PATTERN, postId, postsDir } from "./lib/blog";

const governance = defineCollection({
  loader: glob({
    base: governanceDir,
    pattern: GOVERNANCE_PATTERN,
  }),
});

const posts = defineCollection({
  loader: glob({
    base: postsDir,
    pattern: POSTS_PATTERN,
    generateId: ({ entry }) => postId(entry),
  }),
  schema: ({ image }) =>
    z
      .strictObject({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        authors: z.array(z.string()).nonempty(),
        tags: z.array(z.string()).nonempty(),
        featured: z.boolean().default(false),
        cover: image().optional(),
        coverAlt: z.string().optional(),
      })
      .refine((post) => !post.cover || post.coverAlt, { message: "coverAlt is required with cover" }),
});

export const collections = {
  governance,
  posts,
};
