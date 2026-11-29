import type { PhotoName } from "~/content/photos";
import { getAlt, getPicture } from "~/lib/photos";

type Props = {
  name: PhotoName;
  sizes: string;
  alt?: string;
  className?: string;
  priority?: boolean;
};

export function Picture({ name, sizes, alt, className, priority = false }: Props) {
  const pic = getPicture(name);
  return (
    <picture className={className}>
      {Object.entries(pic.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={pic.img.src}
        width={pic.img.w}
        height={pic.img.h}
        alt={alt ?? getAlt(name)}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
      />
    </picture>
  );
}
