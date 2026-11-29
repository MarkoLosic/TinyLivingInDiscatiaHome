import { photoInfo, type PhotoName } from "~/content/photos";

export type Picture = {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
};

const pictures = import.meta.glob<Picture>("../assets/photos/*.jpg", {
  eager: true,
  import: "default",
  query: { w: "480;800;1200;1800;2400", format: "avif;webp", as: "picture" },
});

const ogImages = import.meta.glob<string>("../assets/photos/*.jpg", {
  eager: true,
  import: "default",
  query: { w: "1200", h: "630", fit: "cover", format: "jpg" },
});

function key(name: string) {
  return `../assets/photos/${name}.jpg`;
}

export function getPicture(name: PhotoName): Picture {
  const pic = pictures[key(name)];
  if (!pic) throw new Error(`Missing photo: ${name}`);
  return pic;
}

export function getAlt(name: PhotoName) {
  return photoInfo[name].alt;
}

export function getOgImage(name: PhotoName) {
  return ogImages[key(name)];
}

export function isPhotoName(name: string): name is PhotoName {
  return name in photoInfo;
}

export function pictureHtml(name: PhotoName, alt: string, sizes: string) {
  const pic = getPicture(name);
  const sources = Object.entries(pic.sources)
    .map(([format, srcset]) => `<source type="image/${format}" srcset="${srcset}" sizes="${sizes}">`)
    .join("");
  return `<picture>${sources}<img src="${pic.img.src}" width="${pic.img.w}" height="${pic.img.h}" alt="${escapeAttr(alt)}" loading="lazy" decoding="async"></picture>`;
}

function escapeAttr(s: string) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
