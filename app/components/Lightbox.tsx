import { useCallback, useEffect, useRef } from "react";
import type { PhotoName } from "~/content/photos";
import { getAlt } from "~/lib/photos";
import { Icon } from "./Icon";
import { Picture } from "./Picture";

type Props = {
  photos: PhotoName[];
  index: number | null;
  onChange: (index: number | null) => void;
};

export function Lightbox({ photos, index, onChange }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      onChange((index + delta + photos.length) % photos.length);
    },
    [index, onChange, photos.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = index === null ? null : photos[index];

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Pregled fotografije"
      onClose={() => onChange(null)}
      onClick={(e) => e.target === dialogRef.current && onChange(null)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {current && (
        <figure className="lightbox__figure">
          <Picture key={current} name={current} sizes="100vw" priority />
          <figcaption>
            <span>{getAlt(current)}</span>
            <span className="lightbox__count">
              {index! + 1} / {photos.length}
            </span>
          </figcaption>
        </figure>
      )}
      <button type="button" className="lightbox__btn lightbox__close" onClick={() => onChange(null)} aria-label="Zatvori">
        <Icon name="close" size={26} />
      </button>
      <button type="button" className="lightbox__btn lightbox__prev" onClick={() => step(-1)} aria-label="Prethodna fotografija">
        <Icon name="arrowLeft" size={26} />
      </button>
      <button type="button" className="lightbox__btn lightbox__next" onClick={() => step(1)} aria-label="Sljedeća fotografija">
        <Icon name="arrowRight" size={26} />
      </button>
    </dialog>
  );
}
