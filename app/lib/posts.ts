import { Marked } from "marked";
import { parse as parseYaml } from "yaml";
import { categories, type CategoryId } from "~/content/site";
import { isPhotoName, pictureHtml, getAlt } from "./photos";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  category: CategoryId;
  categoryLabel: string;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string; draft?: boolean };

const files = import.meta.glob<string>("../../content/posts/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

const BODY_SIZES = "(min-width: 760px) 720px, 100vw";
const WIDE_SIZES = "(min-width: 1100px) 1040px, 100vw";

function escapeAttr(s: string) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Supports both `![alt](photo:name "caption")` and uploaded images `![alt](/uploads/file.jpg "caption")`.
// Prefix the caption with "wide:" to let the figure break out of the text column.
const marked = new Marked({
  renderer: {
    image({ href, title, text }) {
      const wide = title?.startsWith("wide:") ?? false;
      const caption = (title ?? "").replace(/^wide:\s*/, "");

      if (href.startsWith("photo:")) {
        const name = href.replace(/^photo:/, "");
        if (!isPhotoName(name)) {
          throw new Error(`Unknown photo "${href}" in a post. Use photo:<name> from app/content/photos.ts.`);
        }
        const alt = text || getAlt(name);
        return `<figure class="figure${wide ? " figure--wide" : ""}">${pictureHtml(name, alt, wide ? WIDE_SIZES : BODY_SIZES)}${
          caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ""
        }</figure>`;
      }

      return `<figure class="figure${wide ? " figure--wide" : ""}"><picture><img src="${escapeAttr(href)}" alt="${escapeAttr(text)}" loading="lazy" decoding="async"></picture>${
        caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ""
      }</figure>`;
    },
    paragraph({ tokens }) {
      // Avoid wrapping a lone figure in <p>.
      const inner = this.parser.parseInline(tokens);
      return inner.startsWith("<figure") ? inner : `<p>${inner}</p>\n`;
    },
  },
});

function formatIsoDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

function parseFile(path: string, raw: string): Post {
  const slug = path.split("/").pop()!.replace(/\.md$/, "");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`Post ${slug} is missing front matter.`);
  const data = parseYaml(match[1]) as Record<string, unknown>;
  const body = match[2];

  const category = String(data.category) as CategoryId;
  if (!(category in categories)) throw new Error(`Post ${slug}: unknown category "${category}".`);
  const cover = String(data.cover ?? "kuca-naslovna");
  const isKnown = isPhotoName(cover);
  const isExternalOrUpload = cover.startsWith("/") || cover.startsWith("http://") || cover.startsWith("https://");
  if (!isKnown && !isExternalOrUpload) {
    throw new Error(`Post ${slug}: unknown cover photo "${cover}". Use a photo name or an uploaded path like /uploads/...`);
  }

  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: String(data.title),
    date: formatIsoDate(data.date),
    updated: data.updated ? formatIsoDate(data.updated) : undefined,
    excerpt: String(data.excerpt),
    cover,
    coverAlt: data.coverAlt ? String(data.coverAlt) : isKnown ? getAlt(cover) : String(data.title),
    category,
    categoryLabel: categories[category],
    readingMinutes: Math.max(1, Math.ceil(words / 180)),
    html: marked.parse(body, { async: false }),
    draft: data.draft === true,
  };
}

const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => parseFile(path, raw))
  .filter((post) => !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

function toMeta({ html: _html, draft: _draft, ...meta }: Post): PostMeta {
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
