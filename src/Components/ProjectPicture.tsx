import type { ProjectImage } from "../data/projects";

/**
 * Immagine di un progetto. Il browser sceglie tra la versione da 720px e quella intera in base a `sizes`,
 * cioè alla larghezza con cui l'immagine viene mostrata.
 * `eager` va usato solo per immagini visibili appena si apre la pagina: le altre si scaricano scorrendo.
 */
export default function ProjectPicture({
  image,
  sizes,
  eager = false,
  className = "",
}: {
  image: ProjectImage;
  sizes?: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <img
      src={image.src}
      srcSet={image.smallSrc && `${image.smallSrc} 720w, ${image.src} ${image.width}w`}
      sizes={image.smallSrc && sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
