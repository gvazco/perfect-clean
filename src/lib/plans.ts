import { getCollection, type CollectionEntry } from "astro:content";

export type Plan = CollectionEntry<"plans">;

export async function getPlans(): Promise<Plan[]> {
  const plans = await getCollection("plans", ({ data }) => !data.draft);
  return plans.sort(
    (a, b) =>
      a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, "es"),
  );
}
