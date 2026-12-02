import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { GOVERNANCE_PATTERN, governanceDir } from "./lib/governance";

const governance = defineCollection({
  loader: glob({
    base: governanceDir,
    pattern: GOVERNANCE_PATTERN,
  }),
});

export const collections = {
  governance,
};
