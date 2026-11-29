import { Marked } from "marked";
import { parse as parseYaml } from "yaml";
import { categories, type CategoryId } from "~/content/site";
import type { PhotoName } from "~/content/photos";
import { isPhotoName, pictureHtml, getAlt } from "./photos";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  cover: PhotoName;
  coverAlt: string;
  category: CategoryId;
  categoryLabel: string;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string };

const files = import.meta.glob<string>("../../content/posts/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

const BODY_SIZES = "(min-width: 760px) 720px, 100vw";
const WIDE_SIZES = "(min-width: 1100px) 1040px, 100vw";

// `![alt](photo:name "caption")` renders a responsive <figure>.
// Prefix the caption with "wide:" to let the figure break out of the text column.
const marked = new Marked({
  renderer: {
    image({ href, title, text }) {
      const name = href.replace(/^photo:/, "");
      if (!href.startsWith("photo:") || !isPhotoName(name)) {
        throw new Error(`Unknown photo "${href}" in a post. Use photo:<name> from app/content/photos.ts.`);
      }
      const wide = title?.startsWith("wide:") ?? false;
      const caption = (title ?? "").replace(/^wide:\s*/, "");
      const alt = text || getAlt(name);
      return `<figure class="figure${wide ? " figure--wide" : ""}">${pictureHtml(name, alt, wide ? WIDE_SIZES : BODY_SIZES)}${
        caption ? `<figcaption>${caption}</figcaption>` : ""
      }</figure>`;
    },
    paragraph({ tokens }) {
      // Avoid wrapping a lone figure in <p>.
      const inner = this.parser.parseInline(tokens);
      return inner.startsWith("<figure") ? inner : `<p>${inner}</p>\n`;
    },
  },
});

function parseFile(path: string, raw: string): Post {
  const slug = path.split("/").pop()!.replace(/\.md$/, "");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`Post ${slug} is missing front matter.`);
  const data = parseYaml(match[1]) as Record<string, unknown>;
  const body = match[2];

  const category = String(data.category) as CategoryId;
  if (!(category in categories)) throw new Error(`Post ${slug}: unknown category "${category}".`);
  const cover = String(data.cover);
  if (!isPhotoName(cover)) throw new Error(`Post ${slug}: unknown cover photo "${cover}".`);

  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: String(data.title),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date),
    excerpt: String(data.excerpt),
    cover,
    coverAlt: data.coverAlt ? String(data.coverAlt) : getAlt(cover),
    category,
    categoryLabel: categories[category],
    readingMinutes: Math.max(1, Math.ceil(words / 180)),
    html: marked.parse(body, { async: false }),
  };
}

const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => parseFile(path, raw))
  .sort((a, b) => b.date.localeCompare(a.date));

function toMeta({ html: _html, ...meta }: Post): PostMeta {
  return meta;
}

export function getPostList(): PostMeta[] {
  return posts.map(toMeta);
}

export function getPost(slug: string) {
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  const post = posts[index];
  const newer = index > 0 ? toMeta(posts[index - 1]) : null;
  const older = index < posts.length - 1 ? toMeta(posts[index + 1]) : null;
  const related = posts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .concat(posts.filter((p) => p.slug !== slug && p.category !== post.category))
    .slice(0, 2)
    .map(toMeta);
  return { post, newer, older, related };
}
