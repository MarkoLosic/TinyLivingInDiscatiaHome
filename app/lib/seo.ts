import type { MetaDescriptor } from "react-router";
import { site } from "~/content/site";
import type { PhotoName } from "~/content/photos";
import { getOgImage } from "./photos";

type SeoInput = {
  title?: string;
  description?: string;
  path: string;
  image?: PhotoName;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>[];
};

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}

export function seo({ title, description = site.description, path, image = "kuca-naslovna", type = "website", jsonLd = [] }: SeoInput): MetaDescriptor[] {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.tagline}`;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(getOgImage(image));
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: "sr_BA" },
    { property: "og:type", content: type },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(site.placeholderContent ? [{ name: "robots", content: "noindex" }] : []),
    ...jsonLd.map((data) => ({ "script:ld+json": data })),
  ];
}
