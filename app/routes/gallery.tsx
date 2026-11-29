import { useState } from "react";
import type { Route } from "./+types/gallery";
import { seo } from "~/lib/seo";
import { galleryCategories, galleryPhotos, photoInfo, type GalleryCategory } from "~/content/photos";
import { track } from "~/lib/analytics";
import { Picture } from "~/components/Picture";
import { Lightbox } from "~/components/Lightbox";
import { Dimension } from "~/components/Dimension";
import { plural } from "~/lib/format";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Galerija",
    description: "Fotografije tiny kuće, enterijera i prirode oko Banja Luke kroz godišnja doba.",
    path: "/galerija",
    image: "terasa",
  });

const all = galleryPhotos;

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const photos = filter ? all.filter((n) => photoInfo[n].category === filter) : all;

  return (
    <div className="page container">
      <header className="page__header">
        <Dimension label={plural(all.length, "fotografija", "fotografije", "fotografija")} className="opener" />
        <h1 className="page__title">Galerija</h1>
        <p className="lead">Kuća izvana i iznutra, sitnice koje je čine domom i priroda koja je okružuje.</p>
      </header>

      <div className="filters" role="group" aria-label="Filtriraj fotografije">
        <ul>
          <li>
            <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)}>
              Sve
            </button>
          </li>
          {(Object.keys(galleryCategories) as GalleryCategory[]).map((c) => (
            <li key={c}>
              <button type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {galleryCategories[c]}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ul className="gallery" aria-live="polite">
        {photos.map((name, i) => (
          <li key={name}>
            <button
              type="button"
              className="gallery__item"
              onClick={() => {
                setOpen(i);
                track("gallery_open", { photo: name });
              }}
            >
              <Picture name={name} sizes="(min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw" />
              <span className="visually-hidden">Otvori veću fotografiju</span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox photos={photos} index={open} onChange={setOpen} />
    </div>
  );
}
