import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
  label?: string;
}

interface ImageLightboxContextValue {
  openLightbox: (image: LightboxImage) => void;
  closeLightbox: () => void;
}

const ImageLightboxContext = createContext<ImageLightboxContextValue | undefined>(undefined);

export function ImageLightboxProvider({ children }: { children: ReactNode }) {
  const [activeImage, setActiveImage] = useState<LightboxImage | null>(null);

  const openLightbox = useCallback((image: LightboxImage) => {
    setActiveImage(image);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveImage(null);
  }, []);

  useEffect(() => {
    if (!activeImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeImage, closeLightbox]);

  return (
    <ImageLightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      {children}

      {activeImage && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#2E2620]/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.caption || activeImage.alt}
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Cerrar imagen ampliada"
            className="btn-editorial absolute top-5 right-5 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#FAF7F2]/30 bg-[#2E2620]/80 text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2E2620]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-hidden bg-[#FAF7F2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex max-h-[76vh] items-center justify-center bg-[#1F1A16]">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[76vh] w-auto max-w-full object-contain"
              />
            </div>
            {(activeImage.label || activeImage.caption || activeImage.alt) && (
              <div className="border-t border-[#E4D8C7] px-6 py-4">
                {activeImage.label && (
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#7E8C74]">
                    {activeImage.label}
                  </p>
                )}
                <p className="mt-1 font-editorial text-xl text-[#2E2620]">
                  {activeImage.caption ?? activeImage.alt}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </ImageLightboxContext.Provider>
  );
}

export function useImageLightbox() {
  const ctx = useContext(ImageLightboxContext);
  if (!ctx) {
    throw new Error('useImageLightbox debe usarse dentro de ImageLightboxProvider');
  }
  return ctx;
}
