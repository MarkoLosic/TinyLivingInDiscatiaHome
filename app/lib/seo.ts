import type { MetaDescriptor } from "react-router";
import { site } from "~/content/site";
import type { PhotoName } from "~/content/photos";
import { getAlt, getOgImage, isPhotoName } from "./photos";

type SeoInput = {
  title?: string;
  description?: string;
  path: string;
  image?: PhotoName | string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd?: Record<string, unknown>[];
};

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}

export function resolveOgImageUrl(image: PhotoName | string = "kuca-naslovna") {
  if (isPhotoName(image)) return absoluteUrl(getOgImage(image));
  return absoluteUrl(image);
}

export function seo({
  title,
  description = site.description,
  path,
  image = "kuca-naslovna",
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  jsonLd = [],
}: SeoInput): MetaDescriptor[] {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.tagline}`;
  const url = absoluteUrl(path);
  const knownPhoto = isPhotoName(image);
  const imageUrl = resolveOgImageUrl(image);
  const resolvedAlt = imageAlt ?? (knownPhoto ? getAlt(image) : fullTitle);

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
    { property: "og:image:alt", content: resolvedAlt },
    ...(knownPhoto
      ? [
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
        ]
      : []),
    ...(type === "article" && publishedTime ? [{ property: "article:published_time", content: publishedTime }] : []),
    ...(type === "article" && modifiedTime ? [{ property: "article:modified_time", content: modifiedTime }] : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    ...(site.placeholderContent ? [{ name: "robots", content: "noindex" }] : []),
    ...jsonLd.map((data) => ({ "script:ld+json": data })),
  ];
}
