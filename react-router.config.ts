import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import type { Config } from "@react-router/dev/config";

const postDir = path.resolve("content/posts");
const postSlugs = fs
  .readdirSync(postDir)
  .filter((f) => f.endsWith(".md"))
  .filter((f) => {
    const raw = fs.readFileSync(path.join(postDir, f), "utf8");
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) return true;
    const fm = parseYaml(match[1]) as Record<string, unknown>;
    return fm.draft !== true;
  })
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
