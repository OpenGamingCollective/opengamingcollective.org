import { getCollection } from "astro:content";
import { guideLastUpdatedOf, guideOf, sortGuidePages } from "./blog";

export const listGuides = async () => {
  const pages = await getCollection("guides");
  return (await getCollection("guideInfo"))
    .map((guide) => ({
      title: guide.data.name,
      description: guide.data.description,
      updated: guideLastUpdatedOf(guide.id),
      steps: sortGuidePages(pages.filter((p) => guideOf(p) === guide.id)).map((p) => ({
        href: `/guides/${p.id}/`,
        title: p.data.title,
      })),
    }))
    .filter((guide) => guide.steps.length > 0);
};

export type Guide = Awaited<ReturnType<typeof listGuides>>[number];
