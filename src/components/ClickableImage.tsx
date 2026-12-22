import { Expand } from 'lucide-react';
import { useImageLightbox } from '../context/ImageLightboxContext';

interface ClickableImageProps {
  src: string;
  alt: string;
  caption?: string;
  label?: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Envoltorio editorial que permite abrir cualquier fotografía a tamaño completo
 * al hacer clic, con un indicador sutil de ampliación sin píldoras ni círculos.
 */
export function ClickableImage({
  src,
  alt,
  caption,
  label,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  loading = 'lazy',
}: ClickableImageProps) {
  const { openLightbox } = useImageLightbox();

  return (
    <button
      type="button"
      onClick={() => openLightbox({ src, alt, caption, label })}
      aria-label={`Ampliar imagen: ${caption ?? alt}`}
      className={`group/img relative block w-full cursor-zoom-in overflow-hidden bg-[#E4D8C7] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49589] ${containerClassName}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={`transition-transform duration-700 ease-out group-hover/img:scale-[1.035] ${className}`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center bg-[#FAF7F2]/88 text-[#2E2620] opacity-0 transition-opacity duration-300 group-hover/img:opacity-100"
      >
        <Expand className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}
