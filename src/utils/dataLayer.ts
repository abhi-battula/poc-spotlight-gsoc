import contributors from "../data/contributors.json";

export function getAllContributors() {
  return contributors;
}

export function getContributorBySlug(slug: string) {
  return contributors.find((c) => c.slug === slug);
}