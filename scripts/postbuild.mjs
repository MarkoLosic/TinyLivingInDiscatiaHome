// Runs after `react-router build`: writes sitemap.xml, rss.xml, robots.txt and 404.html.
import fs from "node:fs/promises";
import path from "node:path";
import { parse as parseYaml } from "yaml";

const OUT = path.resolve("build/client");
const siteSource = await fs.readFile("app/content/site.ts", "utf8");
const SITE_URL = siteSource.match(/url:\s*"([^"]+)"/)[1].replace(/\/$/, "");
const SITE_NAME = siteSource.match(/name:\s*"([^"]+)"/)[1];
const SITE_DESC = siteSource.match(/description:\s*\n?\s*"([^"]+)"/)[1];

const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const postDir = path.resolve("content/posts");
const posts = [];
for (const file of await fs.readdir(postDir)) {
  if (!file.endsWith(".md")) continue;
  const raw = await fs.readFile(path.join(postDir, file), "utf8");
  const fm = parseYaml(raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  if (fm.draft === true) continue;
  const date = fm.date instanceof Date ? fm.date.toISOString().slice(0, 10) : String(fm.date).slice(0, 10);
  const updated = fm.updated
    ? fm.updated instanceof Date
      ? fm.updated.toISOString().slice(0, 10)
      : String(fm.updated).slice(0, 10)
    : date;
  posts.push({ slug: file.replace(/\.md$/, ""), title: fm.title, excerpt: fm.excerpt, date, updated });
}
posts.sort((a, b) => b.date.localeCompare(a.date));

// Dodaj "/strucnjaci" nazad u listu kad se unesu stvarni kontakti u app/content/professionals.ts.
const pages = ["/", "/blog", "/nasa-kuca", "/okolina", "/galerija", "/o-meni", "/kontakt"];
const today = new Date().toISOString().slice(0, 10);
const urls = [
  ...pages.map((p) => ({ loc: SITE_URL + (p === "/" ? "/" : p), lastmod: p === "/" || p === "/blog" ? posts[0]?.updated ?? today : today })),
  ...posts.map((p) => ({ loc: `${SITE_URL}/blog/${p.slug}`, lastmod: p.updated })),
];

await fs.writeFile(
  path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${escape(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`,
);

await fs.writeFile(
  path.join(OUT, "rss.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escape(SITE_NAME)}</title>
  <link>${SITE_URL}/</link>
  <description>${escape(SITE_DESC)}</description>
  <language>sr</language>
  <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${posts
  .map(
    (p) => `  <item>
    <title>${escape(p.title)}</title>
    <link>${SITE_URL}/blog/${p.slug}</link>
    <guid>${SITE_URL}/blog/${p.slug}</guid>
    <pubDate>${new Date(`${p.date}T08:00:00Z`).toUTCString()}</pubDate>
    <description>${escape(p.excerpt)}</description>
  </item>`,
  )
  .join("\n")}
</channel>
</rss>
`,
);

await fs.writeFile(
  path.join(OUT, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);

// The SPA fallback renders the catch-all route, which shows the "not found" page.
const fallback = path.join(OUT, "__spa-fallback.html");
try {
  await fs.copyFile(fallback, path.join(OUT, "404.html"));
} catch {
  console.warn("postbuild: __spa-fallback.html not found, 404.html not written");
}

console.log(`postbuild: sitemap (${urls.length} URLs), rss (${posts.length} posts), robots, 404`);
