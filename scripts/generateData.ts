import fs from "fs";
import path from "path";
import Asciidoctor  from "asciidoctor";

// const Asciidoctor = (asciidoctor as any).default();
const asciidoctor = Asciidoctor()

const CONTENT_DIR = path.join(process.cwd(), "content");
const OUTPUT_FILE = path.join(process.cwd(), "src/data/contributors.json");

function parseAdoc(content: string) {
  const doc = asciidoctor.load(content);
  const html = asciidoctor.convert(content);

  return {
    title: doc.getDocumentTitle(),
    html,
    attributes: {
      github: doc.getAttribute("page-github"),
      linkedin: doc.getAttribute("page-linkedin"),
      twitter: doc.getAttribute("page-twitter"),
      location: doc.getAttribute("page-location"),
      firstcommit: doc.getAttribute("page-firstcommit"),
      image: doc.getAttribute("page-image"),
      intro: doc.getAttribute("page-intro"),
      datepublished: doc.getAttribute("page-datepublished"),
      featured: doc.getAttribute("page-featured"),
      pronouns: doc.getAttribute("page-pronouns"),
    },
  };
}

function generate() {
  const files = fs.readdirSync(CONTENT_DIR);

  const contributors = files
    .filter((file) => file.endsWith(".adoc"))
    .map((file) => {
      const filePath = path.join(CONTENT_DIR, file);
      const content = fs.readFileSync(filePath, "utf-8");

      const parsed = parseAdoc(content);

      const slug = file.replace(".adoc", ""); // consistent slug

      return {
        slug,
        ...parsed,
      };
    });

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(contributors, null, 2));

  console.log(" contributors.json generated");
}

generate();