import fs from "node:fs";
import path from "node:path";
import type { Config } from "@react-router/dev/config";

const postSlugs = fs
  .readdirSync(path.resolve("content/posts"))
  .filter((f) => f.endsWith(".md"))
  .map((f) => f.replace(/\.md$/, ""));

export default {
  ssr: false,
  async prerender() {
    return [
      "/",
      "/blog",
      "/nasa-kuca",
      "/okolina",
      "/strucnjaci",
      "/galerija",
      "/o-meni",
      "/kontakt",
      ...postSlugs.map((slug) => `/blog/${slug}`),
    ];
  },
} satisfies Config;
