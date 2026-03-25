const files = (import.meta as any).glob("../content/*.adoc", {
  as: "raw",
  eager: true,
});

// the above code will Automatically loads all .adoc files as text
// example like below
// {
//   "../content/kris-stern.adoc": "file content...",
//   "../content/rajiv-singh.adoc": "file content..."
// }

import { parseAdoc } from "./parseAdoc";

export function getAllContributors() {
  const contributors = [];
  console.log("check files var -->",files);
  
  for (const path in files) {
    console.log("each path --->",path);
    
    const content = files[path];
    const parsed = parseAdoc(content as string); // this parseAdoc function will return dataLayer object which have html and other attributes

    const slug = path.split("/").pop()?.replace(".adoc", "");

    contributors.push({
      slug,
      ...parsed,
    });
  }
  console.log("all contributors",contributors);
  

  return contributors;
}

export function getContributorBySlug(slug: string) {
  const all = getAllContributors();
  return all.find((c) => c.slug === slug);
}